import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { extractNewsItems } from "./lib/addNewsCore.mjs";
import { generatePortalFeed, loadPortalFeedModule } from "./generate-portal-feed.mjs";

const fixedGeneratedAt = "2026-08-18T00:00:00.000Z";
const first = await generatePortalFeed(fixedGeneratedAt);
const second = await generatePortalFeed(fixedGeneratedAt);
const { createNewsCandidate, selectFeedCandidates, toPortalImageUrl } =
  await loadPortalFeedModule();
const offsetIsoDatetime =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
const siteOrigin = new URL(first.siteUrl).origin;

assert.equal(first.version, 1);
assert.equal(first.personId, "yukako");
assert.equal(first.siteUrl, "https://yukako-schedule-2026.vercel.app/");
assert.equal(first.generatedAt, fixedGeneratedAt);
assert.equal(first.items.length, 20, "feed must backfill deduped candidates up to 20 items");
const goldenItems = first.items.filter((item) => item.id === "yukako:event:yukako-golden-glass-2026-11" || [
  "https://yukamarilyn.hp.peraichi.com/",
  "https://x.com/yukako_produce/status/2108875455629758737",
  "https://x.com/mokoopy/status/2108881564763635894"
].includes(item.sourceUrl));
assert.equal(goldenItems.length, 1, "情報解禁NEWSと公演を共有フィードで重複させない");
assert.equal(goldenItems[0].id, "yukako:event:yukako-golden-glass-2026-11");
assert.equal(goldenItems[0].startsAt, "2026-11-26T19:00:00+09:00");
assert.equal(goldenItems[0].publishedAt, "2026-10-15T00:00:00+09:00", "チケット解禁後の最新掲載日を共有フィードに反映");
assert.equal(goldenItems[0].sourceUrl, "https://yukamarilyn.hp.peraichi.com/", "最新の申込案内は公演HPを優先");
assert.deepEqual(
  first.items.map((item) => item.id),
  second.items.map((item) => item.id),
  "stable IDs must not change between builds"
);

const ids = new Set();
for (const [index, item] of first.items.entries()) {
  assert.match(item.id, /^yukako:(?:news|update|event|story):/);
  assert.equal(item.personId, "yukako");
  assert.ok(["news", "story", "schedule", "event", "update"].includes(item.type));
  assert.ok(item.title);
  assert.doesNotThrow(() => new URL(item.url));
  assert.match(item.publishedAt, offsetIsoDatetime);
  assert.ok(!Number.isNaN(Date.parse(item.publishedAt)));
  if (item.sourceUrl) assert.doesNotThrow(() => new URL(item.sourceUrl));
  if (item.image) {
    const imageUrl = new URL(item.image);
    assert.equal(imageUrl.origin, siteOrigin, "feed images must use the Yukako portal origin");
  }
  for (const field of ["startsAt", "updatedAt", "endsAt"]) {
    if (!item[field]) continue;
    assert.match(item[field], offsetIsoDatetime, `${field} must include a timezone offset`);
    assert.ok(!Number.isNaN(Date.parse(item[field])));
  }
  assert.equal(item.endsAt, undefined, "unverified event end times must not be emitted");
  assert.ok(!ids.has(item.id), `duplicate id: ${item.id}`);
  ids.add(item.id);

  if (index > 0) {
    assert.ok(
      Date.parse(first.items[index - 1].publishedAt) >= Date.parse(item.publishedAt),
      "items must be newest first"
    );
  }
}

for (const prefix of ["yukako:update:", "yukako:news:", "yukako:event:", "yukako:story:"]) {
  assert.ok(first.items.some((item) => item.id.startsWith(prefix)), `${prefix} source is missing`);
}

const babySharkOgaki = first.items.find(
  (item) => item.id === "yukako:event:babyshark-live-2026-08-22"
);
assert.equal(babySharkOgaki?.startsAt, "2026-08-22T12:30:00+09:00");
assert.equal(
  first.items.find((item) => item.id === "yukako:event:babyshark-live-2026-09-19")
    ?.startsAt,
  "2026-09-19T11:30:00+09:00"
);
assert.equal(
  first.items.find((item) => item.id === "yukako:event:babyshark-live-2026-09-20")
    ?.startsAt,
  "2026-09-20T11:30:00+09:00"
);
// 掲載日の変換は実データの候補で検証し、過去記事を最新20件へ永久固定しない。
const newsSource = await readFile(path.resolve(import.meta.dirname, "..", "src/data/news.ts"), "utf8");
const newsItems = extractNewsItems(newsSource);
const babySharkStoryNews = newsItems.find(
  (item) => item.date === "2026.8.21" && item.text.includes("大垣・福山・久留米")
);
assert.ok(babySharkStoryNews, "8/21 Story must remain in the news data");
const babySharkStory = createNewsCandidate(babySharkStoryNews);
assert.equal(babySharkStory?.item.sourceUrl, "https://www.instagram.com/yoppy_777");
assert.equal(babySharkStory?.item.publishedAt, "2026-08-21T00:00:00+09:00");

const theaterStoryId = "theater-next-year-story-2026-09-21";
const theaterStoryNews = newsItems.find((item) => item.siteUpdateId === theaterStoryId);
assert.ok(theaterStoryNews, "Story identity must survive the news CLI parser");
assert.equal(
  theaterStoryNews.text,
  "「次回出演は来年♪みんな来てね😊」——直近では11月末のプロデュース舞台。「頑張るぞ〜✨（凄い作品レベルです）」"
);
const theaterStoryCandidate = createNewsCandidate(theaterStoryNews);
assert.ok(theaterStoryCandidate);
const storyFeed = await generatePortalFeed("2026-09-21T00:00:00.000Z");
const theaterStories = storyFeed.items.filter(
  (item) => item.id === `yukako:update:${theaterStoryId}` || item.id === theaterStoryCandidate.item.id
);
assert.equal(theaterStories.length, 1, "the same Story must occupy exactly one feed slot");
assert.equal(theaterStories[0].id, `yukako:update:${theaterStoryId}`);
assert.equal(theaterStories[0].title, "「次回出演は来年♪みんな来てね😊」——11月末はプロデュース舞台");
assert.equal(theaterStories[0].summary, "直近では11月末のプロデュース舞台。「頑張るぞ〜✨（凄い作品レベルです）」");
assert.equal(theaterStories[0].image, `${siteOrigin}/images/yukako-theater-arms-open-story-2026-09-21.jpg`);
// 同じプロフィール・同日の別Storyまで消さず、明示した専用カードだけと統合する。
const otherSameDayStory = createNewsCandidate({
  date: theaterStoryNews.date,
  label: "Instagram",
  text: "別のStory",
  url: theaterStoryNews.url
});
const storySelection = selectFeedCandidates([
  { dataset: "siteUpdates", dedupeKeys: [`update:${theaterStoryId}`], item: theaterStories[0] },
  theaterStoryCandidate,
  otherSameDayStory,
  babySharkStory
], "2026-09-21T00:00:00.000Z");
assert.equal(storySelection.length, 3);
assert.ok(storySelection.some(({ item }) => item.id === otherSameDayStory.item.id));
assert.ok(storySelection.some(({ item }) => item.id === babySharkStory.item.id));

const lateListedNews = newsItems.find(
  (item) => item.url === "https://x.com/mokoopy/status/2012824363620331966"
);
assert.ok(lateListedNews, "late-listed source news must remain in the data");
assert.equal(createNewsCandidate(lateListedNews)?.item.publishedAt, "2026-08-18T00:00:00+09:00");
// 掲載日が同じ一括更新でも、6件のNEWS枠を元投稿日が新しいものから選ぶ。
const backfill = Array.from({ length: 9 }, (_, index) => createNewsCandidate({
  date: `2026.12.${index + 1}`,
  listedAt: "2026.12.22",
  label: "X",
  text: `投稿${index + 1}`,
  url: `https://example.com/post/${index + 1}`
}));
const selectedNews = selectFeedCandidates(backfill, "2026-12-22T00:00:00+09:00");
assert.deepEqual(selectedNews.map(({ item }) => item.title), ["投稿9", "投稿8", "投稿7", "投稿6", "投稿5", "投稿4"]);
assert.ok(selectedNews.every(({ item }) => item.publishedAt === "2026-12-22T00:00:00+09:00"));
const castingNews = newsItems.find(
  (item) => item.url === "https://x.com/mokoopy/status/2099829333292675102"
);
assert.ok(castingNews, "casting announcement must remain in the news data");
const castingCandidate = createNewsCandidate(castingNews);
assert.equal(castingCandidate?.item.publishedAt, "2026-09-16T00:00:00+09:00");
assert.equal(castingCandidate?.item.type, "news");
assert.equal(castingCandidate?.item.startsAt, undefined);

assert.equal(
  toPortalImageUrl("/images/example.jpg"),
  "https://yukako-schedule-2026.vercel.app/images/example.jpg"
);
assert.equal(toPortalImageUrl("https://example.com/hotlink.jpg"), undefined);

const reusableProfileNews = [
  createNewsCandidate({
    date: "2026.8.21",
    label: "Instagram",
    text: "Story A",
    url: "https://www.instagram.com/yoppy_777"
  }),
  createNewsCandidate({
    date: "2026.8.22",
    label: "Instagram",
    text: "Story B",
    url: "https://www.instagram.com/yoppy_777"
  })
].filter(Boolean);
assert.equal(reusableProfileNews.length, 2);
assert.notEqual(reusableProfileNews[0].item.id, reusableProfileNews[1].item.id);
assert.equal(
  selectFeedCandidates(
    reusableProfileNews,
    "2026-08-23T00:00:00.000Z"
  ).length,
  2,
  "InstagramプロフィールURLを再利用した別Storyがdedupeで消えている"
);

const fixtureCandidate = ({ dataset, id, publishedAt, startsAt }) => ({
  dataset,
  dedupeKeys: [`fixture:${id}`],
  item: {
    id,
    personId: "yukako",
    type:
      dataset === "events"
        ? "schedule"
        : dataset === "archive"
          ? "story"
          : dataset === "news"
            ? "news"
            : "update",
    title: id,
    url: "https://yukako-schedule-2026.vercel.app/",
    publishedAt,
    ...(startsAt ? { startsAt } : {})
  }
});

// 14:00 JST時点で開始済みでも同一日なので保護される。より新しく掲載された過去予定が
// 5件あっても、eventsの過去枠4件とは別に20件feedへ残す。
const sameDayStartedEvent = fixtureCandidate({
  dataset: "events",
  id: "yukako:event:fixture-same-day",
  publishedAt: "2025-01-01T00:00:00+09:00",
  startsAt: "2026-08-22T12:30:00+09:00"
});
const newerPastEvents = Array.from({ length: 5 }, (_, index) =>
  fixtureCandidate({
    dataset: "events",
    id: `yukako:event:fixture-past-${index}`,
    publishedAt: `2026-08-${pad(18 - index)}T00:00:00+09:00`,
    startsAt: `2026-08-0${index + 1}T10:00:00+09:00`
  })
);
const fillerCandidates = [
  ...Array.from({ length: 8 }, (_, index) =>
    fixtureCandidate({
      dataset: "siteUpdates",
      id: `yukako:update:fixture-${index}`,
      publishedAt: `2026-08-${pad(20 - index)}T00:00:00+09:00`
    })
  ),
  ...Array.from({ length: 5 }, (_, index) =>
    fixtureCandidate({
      dataset: "news",
      id: `yukako:news:fixture-${index}`,
      publishedAt: `2026-08-${pad(20 - index)}T00:00:00+09:00`
    })
  ),
  ...Array.from({ length: 3 }, (_, index) =>
    fixtureCandidate({
      dataset: "archive",
      id: `yukako:story:fixture-${index}`,
      publishedAt: `2026-08-${pad(20 - index)}T00:00:00+09:00`
    })
  )
];
const fixtureSelection = selectFeedCandidates(
  [sameDayStartedEvent, ...newerPastEvents, ...fillerCandidates],
  "2026-08-22T05:00:00.000Z"
);
assert.equal(fixtureSelection.length, 20);
assert.ok(
  fixtureSelection.some(({ item }) => item.id === sameDayStartedEvent.item.id),
  "today/future event must survive newer published past events and the 20-item cap"
);
assert.equal(
  fixtureSelection.filter(({ dataset }) => dataset === "events").length,
  5,
  "the 4-event source limit applies only to past events"
);

// 初回を過ぎても、終演時刻未発表の公演は最終日まで件数制限から保護する。
const periodCandidate = {
  ...fixtureCandidate({
    dataset: "events",
    id: "yukako:event:fixture-period",
    publishedAt: "2025-01-01T00:00:00+09:00",
    startsAt: "2026-11-26T19:00:00+09:00"
  }),
  selectionThroughDate: "2026-11-30"
};
const crowdedPeriodCandidates = [periodCandidate, ...newerPastEvents, ...fillerCandidates];
for (const generatedAt of ["2026-11-25T12:00:00Z", "2026-11-28T12:00:00Z", "2026-11-30T14:59:59Z"]) {
  const selection = selectFeedCandidates(crowdedPeriodCandidates, generatedAt);
  assert.equal(selection.length, 20);
  assert.ok(selection.some(({ item }) => item.id === periodCandidate.item.id));
  assert.equal(selection.filter(({ dataset }) => dataset === "events").length, 5);
  const goldenOnDate = (await generatePortalFeed(generatedAt)).items.find((item) => item.id === goldenItems[0].id);
  assert.ok(goldenOnDate);
  assert.equal(goldenOnDate.endsAt, undefined);
  assert.equal(JSON.stringify(goldenOnDate).includes("selectionThroughDate"), false);
}
assert.ok(!selectFeedCandidates(crowdedPeriodCandidates, "2026-11-30T15:00:00Z")
  .some(({ item }) => item.id === periodCandidate.item.id));

// 今日・未来予定だけで20件を超える場合は、JST基準で開始が近い20件を残す。
const tooManyUpcomingEvents = Array.from({ length: 21 }, (_, index) =>
  fixtureCandidate({
    dataset: "events",
    id: `yukako:event:fixture-upcoming-${index}`,
    publishedAt: `2026-08-${pad(20 - (index % 10))}T00:00:00+09:00`,
    startsAt: `2026-08-22T${pad(index)}:00:00+09:00`
  })
);
const cappedUpcomingSelection = selectFeedCandidates(
  tooManyUpcomingEvents,
  "2026-08-21T15:00:00.000Z"
);
assert.equal(cappedUpcomingSelection.length, 20);
assert.ok(
  cappedUpcomingSelection.some(({ item }) => item.id.endsWith("upcoming-0"))
);
assert.ok(
  !cappedUpcomingSelection.some(({ item }) => item.id.endsWith("upcoming-20"))
);

// 残り枠が1件しかないときは、source列挙順ではなく公開日時が新しい候補を残す。
const scarceSlotSelection = selectFeedCandidates(
  [
    ...tooManyUpcomingEvents.slice(0, 19),
    fixtureCandidate({
      dataset: "siteUpdates",
      id: "yukako:update:fixture-old-diversity",
      publishedAt: "2026-08-01T00:00:00+09:00"
    }),
    fixtureCandidate({
      dataset: "archive",
      id: "yukako:story:fixture-new-diversity",
      publishedAt: "2026-08-21T00:00:00+09:00"
    })
  ],
  "2026-08-21T15:00:00.000Z"
);
assert.equal(scarceSlotSelection.length, 20);
assert.ok(
  scarceSlotSelection.some(({ item }) => item.id === "yukako:story:fixture-new-diversity"),
  "when diversity slots are scarce, the newest filler must win"
);
assert.ok(
  !scarceSlotSelection.some(({ item }) => item.id === "yukako:update:fixture-old-diversity")
);

const distPath = path.resolve(import.meta.dirname, "..", "dist", "portal-feed.json");
try {
  const builtFeed = JSON.parse(await readFile(distPath, "utf8"));
  const regeneratedBuiltFeed = await generatePortalFeed(builtFeed.generatedAt);
  assert.deepEqual(
    builtFeed.items.map((item) => item.id),
    regeneratedBuiltFeed.items.map((item) => item.id),
    "dist feed IDs must match a regenerated feed"
  );
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

console.log(`portal feed test: ${first.items.length} items, stable and contract-valid`);

function pad(value) {
  return String(value).padStart(2, "0");
}
