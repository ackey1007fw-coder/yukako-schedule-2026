import { archiveItems } from "../data/archive";
import { events } from "../data/events";
import { news, type NewsItem } from "../data/news";
import { profile } from "../data/profile";
import { siteUpdates } from "../data/siteUpdates";
import { isReusableInstagramProfileUrl } from "./sourceUrl";

const PERSON_ID = "yukako" as const;
const SITE_URL = "https://yukako-schedule-2026.vercel.app/";
const SITE_ORIGIN = new URL(SITE_URL).origin;
const MAX_ITEMS = 20;
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const OFFSET_ISO_DATETIME =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

export type PortalFeed = {
  version: 1;
  personId: typeof PERSON_ID;
  siteName: string;
  siteUrl: string;
  generatedAt: string;
  items: PortalFeedItem[];
};

export type PortalFeedItem = {
  id: string;
  personId: typeof PERSON_ID;
  type: "news" | "story" | "schedule" | "event" | "update";
  title: string;
  summary?: string;
  url: string;
  sourceUrl?: string;
  publishedAt: string;
  updatedAt?: string;
  startsAt?: string;
  endsAt?: string;
  image?: string;
};

type SourceDataset = "siteUpdates" | "news" | "events" | "archive";

export type PortalFeedCandidate = {
  dataset: SourceDataset;
  dedupeKeys: string[];
  /** 日付のみの公演最終日。選択専用で、公開する終演時刻ではない。 */
  selectionThroughDate?: string;
  /** 同日にまとめて掲載したNEWSの並び順にだけ使う元投稿日。 */
  sourceDate?: string;
  item: PortalFeedItem;
};

const sourceLimits: Record<SourceDataset, number> = {
  siteUpdates: 8,
  news: 6,
  events: 4,
  archive: 3
};

const sourcePriority: Record<SourceDataset, number> = {
  events: 0,
  archive: 1,
  siteUpdates: 2,
  news: 3
};

const pad = (value: number) => String(value).padStart(2, "0");

const toJstIso = (value: string | undefined): string | undefined => {
  if (!value) return undefined;

  if (value.includes("T")) {
    return OFFSET_ISO_DATETIME.test(value) && !Number.isNaN(Date.parse(value))
      ? value
      : undefined;
  }

  const match = value.match(
    /^(\d{4})[.-](\d{1,2})[.-](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/
  );
  if (!match) return undefined;

  const [, yearText, monthText, dayText, hourText, minuteText, secondText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText ?? 0);
  const minute = Number(minuteText ?? 0);
  const second = Number(secondText ?? 0);
  const check = new Date(Date.UTC(year, month - 1, day, hour, minute, second));

  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day ||
    hour > 23 ||
    minute > 59 ||
    second > 59
  ) {
    return undefined;
  }

  return `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:${pad(second)}+09:00`;
};

const absoluteSiteUrl = (path: string) => new URL(path, SITE_URL).toString();

export const toPortalImageUrl = (path: string | undefined) => {
  if (!path) return undefined;
  try {
    const url = new URL(path, SITE_URL);
    return url.origin === SITE_ORIGIN ? url.toString() : undefined;
  } catch {
    return undefined;
  }
};

const normalizedUrl = (value: string | undefined) => {
  if (!value) return undefined;
  try {
    const url = new URL(value, SITE_URL);
    url.hash = "";
    url.search = "";
    url.hostname = url.hostname.toLowerCase();
    url.pathname = url.pathname.replace(/\/$/, "") || "/";
    return url.toString();
  } catch {
    return undefined;
  }
};

const stableHash = (value: string) => {
  let hash = 0xcbf29ce484222325n;
  for (const character of value) {
    hash ^= BigInt(character.codePointAt(0) ?? 0);
    hash = BigInt.asUintN(64, hash * 0x100000001b3n);
  }
  return hash.toString(16).padStart(16, "0");
};

const topicKey = (stableValue: string) =>
  stableValue
    .toLowerCase()
    .replace(/(?:19|20)\d{2}/g, "-")
    .replace(/(^|-)\d{1,2}(?=-|$)/g, "-")
    .replace(/(^|-)(?:news|story|event|update)(?=-|$)/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");

const publishedNewestFirst = (a: PortalFeedCandidate, b: PortalFeedCandidate) =>
  Date.parse(b.item.publishedAt) - Date.parse(a.item.publishedAt) ||
  Date.parse(b.sourceDate ?? b.item.publishedAt) - Date.parse(a.sourceDate ?? a.item.publishedAt) ||
  a.item.id.localeCompare(b.item.id);

const sourceKey = (value: string | undefined) => {
  if (isReusableInstagramProfileUrl(value)) return undefined;
  const normalized = normalizedUrl(value);
  return normalized ? `source:${normalized}` : undefined;
};

const isSyntheticNewsUpdate = (update: (typeof siteUpdates)[number]) =>
  news.some(
    (item) =>
      item.date === update.date &&
      item.text === update.title &&
      normalizedUrl(item.url) === normalizedUrl(update.sourceUrl)
  );

export const createNewsCandidate = (item: NewsItem): PortalFeedCandidate | undefined => {
  const publishedAt = toJstIso(item.listedAt ?? item.date);
  if (!publishedAt) return undefined;

  const sourceUrl = item.url.startsWith("#") ? undefined : item.url;
  const dedupeKey = sourceKey(sourceUrl);
  const normalizedSource = normalizedUrl(sourceUrl);
  const stableMaterial = dedupeKey
    ? normalizedSource ?? `${item.url}|${item.date}|${item.text}`
    : `${normalizedSource ?? item.url}|${item.date}|${item.text}`;

  return {
    dataset: "news",
    sourceDate: toJstIso(item.date),
    dedupeKeys: [
      ...(dedupeKey ? [dedupeKey] : [`news:${stableHash(stableMaterial)}`]),
      ...(item.siteUpdateId ? [`update:${item.siteUpdateId}`] : [])
    ],
    item: {
      id: `yukako:news:${stableHash(stableMaterial)}`,
      personId: PERSON_ID,
      type: "news",
      title: item.text,
      url: absoluteSiteUrl(item.url.startsWith("#") ? item.url : "#updates"),
      sourceUrl,
      publishedAt
    }
  };
};

const newsCandidates: PortalFeedCandidate[] = news.flatMap((item) => {
  const candidate = createNewsCandidate(item);
  return candidate ? [candidate] : [];
});

const siteUpdateCandidates: PortalFeedCandidate[] = siteUpdates.flatMap((update) => {
  if (isSyntheticNewsUpdate(update)) return [];

  const matchingNews = isReusableInstagramProfileUrl(update.sourceUrl)
    ? undefined
    : news.find((item) => normalizedUrl(item.url) === normalizedUrl(update.sourceUrl));
  // 専用カードとnewsが同じ元投稿を指す場合も、news側の掲載日を失わない。
  const publishedAt = toJstIso(matchingNews?.listedAt ?? matchingNews?.date ?? update.date);
  if (!publishedAt) return [];

  const anchor = update.anchor?.startsWith("#") ? update.anchor : "#updates";
  const hasIndexId = /^(?:news|gojet-feature)-\d+$/.test(update.id);
  const stableLocalId = hasIndexId
    ? `generated-${stableHash(
        normalizedUrl(update.sourceUrl) ?? `${anchor}|${update.date}|${update.title}`
      )}`
    : update.id;
  const dedupeKeys = [`topic:${topicKey(stableLocalId)}`, `update:${update.id}`];
  const externalKey = sourceKey(update.sourceUrl);
  if (externalKey) dedupeKeys.push(externalKey);

  return [
    {
      dataset: "siteUpdates",
      dedupeKeys,
      item: {
        id: `yukako:update:${stableLocalId}`,
        personId: PERSON_ID,
        type: "update",
        title: update.title,
        summary: update.summary,
        url: absoluteSiteUrl(anchor),
        sourceUrl: update.sourceUrl,
        publishedAt,
        image: toPortalImageUrl(update.image?.src)
      }
    }
  ];
});

const archiveCandidates: PortalFeedCandidate[] = archiveItems.flatMap((archive) => {
  if (!archive.featured) return [];

  // archive.ts では dateModified が「サイトに記事を掲載した日」を表す。
  const publishedAt = toJstIso(archive.dateModified);
  if (!publishedAt) return [];

  const dedupeKeys = [`topic:${topicKey(archive.slug)}`];
  const externalKey = sourceKey(archive.sourceUrl.url);
  if (externalKey) dedupeKeys.push(externalKey);

  return [
    {
      dataset: "archive",
      dedupeKeys,
      item: {
        id: `yukako:story:${archive.slug}`,
        personId: PERSON_ID,
        type: "story",
        title: archive.title,
        summary: archive.summary,
        url: absoluteSiteUrl(`/archive/${archive.slug}`),
        sourceUrl: archive.sourceUrl.url,
        publishedAt,
        image: toPortalImageUrl(archive.ogImage ?? archive.images[0]?.src)
      }
    }
  ];
});

const eventTopicCounts = new Map<string, number>();
for (const event of events) {
  const key = topicKey(event.id);
  eventTopicCounts.set(key, (eventTopicCounts.get(key) ?? 0) + 1);
}

const eventCandidates: PortalFeedCandidate[] = events.flatMap((event) => {
  const publishedAt = toJstIso(event.listedAt);
  const startsAt = toJstIso(event.startAt);
  if (!publishedAt || !startsAt) return [];

  // Golden & Glass の10/15申込案内は公演HPを一次導線にする。
  // 他の公演は従来どおり本人SNSを優先して、過去の配信／出演履歴を維持。
  const source =
    (event.id === "yukako-golden-glass-2026-11"
      ? event.links.find((link) => link.kind === "info")
      : undefined) ??
    event.links.find((link) => link.kind === "sns") ??
    event.links.find((link) => link.kind === "info") ??
    event.links.find((link) => link.kind === "ticket");
  const eventTopic = topicKey(event.id);
  // NEWSのsiteUpdateIdと同じ公演を、共有フィードでは1件にまとめる。
  const dedupeKeys = [`event:${event.id}`, `update:${event.id}`];
  if (eventTopicCounts.get(eventTopic) === 1) {
    dedupeKeys.push(`topic:${eventTopic}`);
  }

  return [
    {
      dataset: "events",
      dedupeKeys,
      selectionThroughDate: event.endAt && /^\d{4}-\d{2}-\d{2}$/.test(event.endAt)
        ? event.endAt
        : undefined,
      item: {
        id: `yukako:event:${event.id}`,
        personId: PERSON_ID,
        type: event.category === "event" || event.category === "birthday" ? "event" : "schedule",
        title: event.title,
        summary: event.summary,
        url: absoluteSiteUrl(`#event-${event.id}`),
        sourceUrl: source?.url,
        publishedAt,
        startsAt,
        // events.endAt には表示境界や最終回の開始時刻も含まれるため、
        // 確認済みの終了時刻を表す専用フィールドができるまでは公開しない。
        image: toPortalImageUrl(event.image)
      }
    }
  ];
});

const allCandidates: PortalFeedCandidate[] = [
  ...siteUpdateCandidates,
  ...newsCandidates,
  ...eventCandidates,
  ...archiveCandidates
];

const jstDateOf = (value: string) => {
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) return undefined;
  return new Date(timestamp + JST_OFFSET_MS).toISOString().slice(0, 10);
};

const isTodayOrFutureEvent = (candidate: PortalFeedCandidate, referenceJstDate: string) => {
  if (candidate.dataset !== "events" || !candidate.item.startsAt) return false;
  const throughJstDate = candidate.selectionThroughDate ?? jstDateOf(candidate.item.startsAt);
  return Boolean(throughJstDate && throughJstDate >= referenceJstDate);
};

const dedupeCandidates = (
  candidates: readonly PortalFeedCandidate[],
  protectedIds = new Set<string>(),
  limits?: Readonly<Record<SourceDataset, number>>
) => {
  const seen = new Set<string>();
  const kept: PortalFeedCandidate[] = [];
  const keptByDataset = new Map<SourceDataset, number>();

  const prioritized = [...candidates].sort(
    (a, b) =>
      Number(protectedIds.has(b.item.id)) - Number(protectedIds.has(a.item.id)) ||
      sourcePriority[a.dataset] - sourcePriority[b.dataset] ||
      publishedNewestFirst(a, b)
  );

  for (const candidate of prioritized) {
    const isProtected = protectedIds.has(candidate.item.id);
    const keptCount = keptByDataset.get(candidate.dataset) ?? 0;
    if (!isProtected && limits && keptCount >= limits[candidate.dataset]) continue;

    const duplicate = candidate.dedupeKeys.some((key) => seen.has(key));
    // 重複候補の別キーも記録し、event -> update -> news のような連鎖重複を止める。
    candidate.dedupeKeys.forEach((key) => seen.add(key));
    if (duplicate) continue;

    kept.push(candidate);
    if (!isProtected) keptByDataset.set(candidate.dataset, keptCount + 1);
  }

  return kept;
};

export const selectFeedCandidates = (
  candidates: readonly PortalFeedCandidate[],
  generatedAt: string,
  maxItems = MAX_ITEMS
) => {
  const referenceJstDate = jstDateOf(generatedAt);
  if (!referenceJstDate) throw new Error(`Invalid selection reference: ${generatedAt}`);
  if (maxItems <= 0) return [];

  const protectedEvents = candidates.filter((candidate) =>
    isTodayOrFutureEvent(candidate, referenceJstDate)
  );
  const protectedIds = new Set(protectedEvents.map(({ item }) => item.id));

  // sourceLimits.events は過去予定の補充上限。今日・未来予定は上限を迂回して全て候補へ入れる。
  // 重複候補が上限枠を消費しないよう、全候補をdedupeへ渡して採用件数で上限を数える。
  const fallbackCandidates = candidates.filter(
    (candidate) =>
      candidate.dataset !== "events" || !protectedIds.has(candidate.item.id)
  );

  const deduped = dedupeCandidates(
    [...protectedEvents, ...fallbackCandidates],
    protectedIds,
    sourceLimits
  );
  const dedupedProtectedEvents = deduped
    .filter(({ item }) => protectedIds.has(item.id))
    .sort(
      (a, b) =>
        Date.parse(a.item.startsAt as string) - Date.parse(b.item.startsAt as string) ||
        publishedNewestFirst(a, b)
    )
    .slice(0, maxItems);
  const remainingSlots = maxItems - dedupedProtectedEvents.length;
  const nonProtectedFillers = deduped
    .filter(({ item }) => !protectedIds.has(item.id))
    .sort(publishedNewestFirst);

  // feedが十分な枠を持つときは、各データソースを最低1件は残す。
  // 新しい更新や保護予定が増えても archive/news などの種類ごと丸ごと消えないようにする。
  const representedDatasets = new Set(dedupedProtectedEvents.map(({ dataset }) => dataset));
  const diversityCandidates = (Object.keys(sourceLimits) as SourceDataset[])
    .filter((dataset) => !representedDatasets.has(dataset))
    .flatMap((dataset) => {
      const candidate = nonProtectedFillers.find((item) => item.dataset === dataset);
      return candidate ? [candidate] : [];
    });
  // 全sourceを残せるだけの枠がある場合だけ多様性を保証する。
  // 枠が足りない場合は、種類の列挙順ではなく公開日時の新しい候補を優先する。
  const requiredFillers =
    diversityCandidates.length <= remainingSlots ? diversityCandidates : [];
  const requiredIds = new Set(requiredFillers.map(({ item }) => item.id));
  const additionalFillers = nonProtectedFillers
    .filter(({ item }) => !requiredIds.has(item.id))
    .slice(0, Math.max(0, remainingSlots - requiredFillers.length));

  // 選択時は今日・未来予定とソース多様性を保護するが、公開配列はcontractどおりpublishedAt降順に戻す。
  return [...dedupedProtectedEvents, ...requiredFillers, ...additionalFillers].sort(
    publishedNewestFirst
  );
};

export const createPortalFeed = (generatedAt = new Date().toISOString()): PortalFeed => {
  const normalizedGeneratedAt = new Date(generatedAt);
  if (Number.isNaN(normalizedGeneratedAt.getTime())) {
    throw new Error(`Invalid generatedAt: ${generatedAt}`);
  }

  const items = selectFeedCandidates(
    allCandidates,
    normalizedGeneratedAt.toISOString()
  ).map(({ item }) => item);

  return {
    version: 1,
    personId: PERSON_ID,
    siteName: profile.theme,
    siteUrl: SITE_URL,
    generatedAt: normalizedGeneratedAt.toISOString(),
    items
  };
};
