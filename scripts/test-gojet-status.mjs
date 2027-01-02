import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true }
});

try {
  const {
    getGojetStatus,
    getPerformanceLiveStatus,
    summarizeGojetDayLiveStatus
  } = await server.ssrLoadModule("/src/lib/gojetStatus.ts");
  const { GojetPerformancePanel } = await server.ssrLoadModule(
    "/src/components/GojetPerformancePanel.tsx"
  );
  const { PriorityBanner } = await server.ssrLoadModule(
    "/src/components/PriorityBanner.tsx"
  );
  const { QuickNav } = await server.ssrLoadModule(
    "/src/components/QuickNav.tsx"
  );
  const { TodayNextPanel } = await server.ssrLoadModule(
    "/src/components/TodayNextPanel.tsx"
  );
  const { gojetFeatureUpdates } = await server.ssrLoadModule(
    "/src/data/gojetFeatureUpdates.ts"
  );
  const { siteUpdates: latestSiteUpdates, updateTimestamp: auditUpdateTimestamp } = await server.ssrLoadModule(
    "/src/data/siteUpdates.ts"
  );

  // 先頭は8/24 19:16のプロデュース公演アカウント（メグのオリジナル楽曲・歌詞カード）。
  const originalSongsMegPost = gojetFeatureUpdates[0];
  assert.equal(
    originalSongsMegPost.postUrl,
    "https://x.com/yukako_produce/status/2091831946922045674"
  );
  assert.equal(
    originalSongsMegPost.anchorId,
    "gojet-original-songs-meg-2026-08-24"
  );
  assert.equal(originalSongsMegPost.date, "2026.8.24 19:16");
  assert.equal(originalSongsMegPost.imageLayout, "contain");
  assert.equal(originalSongsMegPost.photos?.length, 1);
  assert.equal(
    originalSongsMegPost.photos?.[0]?.src,
    "/images/yukajet/2026-08-24-mitometakunai-noni-lyrics.jpg"
  );
  assert.match(originalSongsMegPost.title, /『認めたくないのに』/);
  assert.match(originalSongsMegPost.caption, /オリジナル楽曲②/);
  assert.equal(originalSongsMegPost.quotedPost?.handle, "@yukako_produce");
  assert.equal(
    originalSongsMegPost.quotedPost?.url,
    "https://x.com/yukako_produce/status/2090048586331676998",
    "引用元はオリジナル楽曲①（美里）へのリンクを残す"
  );
  originalSongsMegPost.photos?.forEach((image) => {
    assert.ok(
      existsSync(new URL(`../public${image.src}`, import.meta.url)),
      `オリジナル楽曲②の歌詞カード画像が無い: public${image.src}`
    );
  });
  const originalSongsMegUpdate = latestSiteUpdates.find(
    (update) => update.anchor === "#gojet-original-songs-meg-2026-08-24"
  );
  assert.ok(originalSongsMegUpdate, "最新情報にオリジナル楽曲②の記事が無い");
  const castCallUpdate = latestSiteUpdates.find(
    (update) => update.sourceUrl === "https://x.com/mokoopy/status/2099829333292675102"
  );
  assert.ok(castCallUpdate, "9/15 出演者募集が最新情報から消えている");
  // 履歴の内容検証と、新しい順の表示契約を分離する。特定記事を永久に先頭へ固定しない。
  for (let index = 1; index < latestSiteUpdates.length; index += 1) {
    assert.ok(
      auditUpdateTimestamp(latestSiteUpdates[index - 1].date) >= auditUpdateTimestamp(latestSiteUpdates[index].date),
      "最新情報が投稿日降順になっていない"
    );
  }
  assert.equal(castCallUpdate.additionalSource?.url, "https://x.com/yukako_produce/status/2099831161489084736");
  assert.equal(castCallUpdate.additionalSource?.label, "プロデュースアカウントの告知");
  assert.match(castCallUpdate.summary ?? "", /9\/15時点/);
  assert.match(castCallUpdate.summary ?? "", /タイトル・会場・開演は未発表/);
  assert.equal(castCallUpdate.date, "2026.9.15");
  assert.equal(castCallUpdate.category, "X");
  assert.match(castCallUpdate.title ?? "", /出演者募集/);
  assert.match(castCallUpdate.title ?? "", /2026\.11\.26〜11\.30（東京）/);
  assert.doesNotMatch(castCallUpdate.title ?? "", /11月公演決定/);
  assert.doesNotMatch(castCallUpdate.title ?? "", /公式|公認/);
  assert.equal(
    latestSiteUpdates.filter(
      (update) =>
        update.sourceUrl === "https://x.com/mokoopy/status/2099829333292675102"
    ).length,
    1,
    "9/15 出演者募集が最新情報に重複している"
  );
  const dancerCallUpdate = latestSiteUpdates.find(
    (update) => update.sourceUrl === "https://x.com/mokoopy/status/2103827646480355682"
  );
  assert.ok(dancerCallUpdate, "9/26 女性ダンサー募集が最新情報から消えている");
  assert.equal(dancerCallUpdate.date, "2026.9.26");
  assert.equal(dancerCallUpdate.category, "X");
  assert.match(dancerCallUpdate.title ?? "", /女性ダンサーを引き続き募集/);
  assert.match(dancerCallUpdate.summary ?? "", /2026\.11\.26〜11\.30（東京）/);
  assert.equal(dancerCallUpdate.additionalSource?.url, "https://x.com/mokoopy/status/2099829333292675102");
  assert.equal(dancerCallUpdate.additionalSource?.label, "出演者募集の元投稿");
  assert.doesNotMatch(dancerCallUpdate.title ?? "", /公式|公認/);
  assert.equal(
    latestSiteUpdates.filter(
      (update) =>
        update.sourceUrl === "https://x.com/mokoopy/status/2103827646480355682"
    ).length,
    1,
    "9/26 女性ダンサー募集が最新情報に重複している"
  );
  const mgjNextUpdate = latestSiteUpdates.find(
    (update) => update.id === "mgj-next-body-and-soul-2026-09-12"
  );
  assert.ok(mgjNextUpdate, "9/12 MGJ NEXT Body & Soulが最新情報から消えている");
  assert.equal(
    mgjNextUpdate.sourceUrl,
    "https://www.instagram.com/reel/DIoCRxxTKMS/"
  );
  assert.equal(mgjNextUpdate.category, "MGJ NEXT");
  assert.match(mgjNextUpdate.title ?? "", /Body & Soul/);
  assert.equal(
    mgjNextUpdate.image?.src,
    "/images/yukako-mgj-next-body-and-soul-2026-09-12.jpg"
  );
  assert.equal(mgjNextUpdate.imageLayout, "contain");
  const theaterStoryUpdate = latestSiteUpdates.find(
    (update) => update.id === "theater-next-year-story-2026-09-21"
  );
  assert.ok(theaterStoryUpdate, "9/21 劇場ストーリーズが最新情報から消えている");
  assert.equal(theaterStoryUpdate.date, "2026.9.21");
  assert.equal(theaterStoryUpdate.category, "Instagram");
  assert.equal(theaterStoryUpdate.sourceUrl, "https://www.instagram.com/yoppy_777");
  assert.equal(
    theaterStoryUpdate.image?.src,
    "/images/yukako-theater-arms-open-story-2026-09-21.jpg"
  );
  assert.equal(theaterStoryUpdate.imageLayout, "contain");
  assert.match(theaterStoryUpdate.title ?? "", /次回出演は来年/);
  assert.match(theaterStoryUpdate.summary ?? "", /11月末のプロデュース舞台/);
  assert.doesNotMatch(theaterStoryUpdate.title ?? "", /公式|公認/);
  assert.ok(
    existsSync(new URL("../public/images/yukako-theater-arms-open-story-2026-09-21.jpg", import.meta.url)),
    "9/21 劇場ストーリーズの写真が public/images に無い"
  );
  assert.equal(
    latestSiteUpdates.filter((update) => update.id === "theater-next-year-story-2026-09-21").length,
    1,
    "9/21 劇場ストーリーズが最新情報に重複している"
  );
  const mgjNextNewUpdate = latestSiteUpdates.find(
    (update) => update.id === "mgj-next-body-and-soul-2026-09-18"
  );
  assert.ok(mgjNextNewUpdate, "9/18 MGJ NEXT Body & Soulが最新情報から消えている");
  assert.equal(
    mgjNextNewUpdate.sourceUrl,
    "https://www.instagram.com/reel/DdbLANUy4Aj/"
  );
  assert.equal(mgjNextNewUpdate.category, "MGJ NEXT");
  assert.match(mgjNextNewUpdate.title ?? "", /Body & Soul/);
  assert.equal(
    mgjNextNewUpdate.image?.src,
    "/images/yukako-mgj-next-body-and-soul-2026-09-18.jpg"
  );
  assert.equal(mgjNextNewUpdate.imageLayout, "contain");
  assert.equal(mgjNextNewUpdate.anchor, "#latest-reel");
  assert.ok(
    existsSync(new URL("../public/videos/yukako-mgj-next-body-and-soul-2026-09-18.mp4", import.meta.url)),
    "9/18 Body & Soulの動画が public/videos に無い"
  );
  assert.ok(
    existsSync(new URL("../public/images/yukako-mgj-next-body-and-soul-2026-09-18.jpg", import.meta.url)),
    "9/18 Body & Soulのポスターが public/images に無い"
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) => update.sourceUrl === "https://www.instagram.com/reel/DdbLANUy4Aj/"
    ).length,
    1,
    "9/18 Body & Soulが最新情報に重複している"
  );
  const missPeaceUpdate = latestSiteUpdates.find(
    (update) => update.id === "miss-grand-japan-miss-peace-reflection-2026-09-11"
  );
  assert.ok(missPeaceUpdate, "9/11 MISS PEACE振り返りが最新情報から消えている");
  assert.ok(
    existsSync(new URL("../public/images/yukako-mgj-miss-peace-reflection-2026-09-11.jpg", import.meta.url)),
    "9/11 MISS PEACE振り返りの写真が public/images に無い"
  );
  assert.equal(
    latestSiteUpdates.filter((update) => update.sourceUrl === "https://x.com/mokoopy/status/2098071506643480765").length,
    1,
    "9/11 MISS PEACE振り返りが最新情報に重複している"
  );
  const novemberStagePlanUpdate = latestSiteUpdates.find(
    (update) =>
      update.sourceUrl === "https://x.com/mokoopy/status/2097938152237506926"
  );
  assert.ok(novemberStagePlanUpdate, "9/10 11月舞台の案の最新情報が消えている");
  assert.equal(novemberStagePlanUpdate.date, "2026.9.10");
  assert.equal(novemberStagePlanUpdate.category, "X");
  assert.match(novemberStagePlanUpdate.title ?? "", /11月の舞台の案/);
  assert.match(novemberStagePlanUpdate.title ?? "", /タイトル・会場・開演は未発表/);
  assert.doesNotMatch(novemberStagePlanUpdate.title ?? "", /11月公演決定/);
  assert.match(novemberStagePlanUpdate.title ?? "", /#ゆかJET の投稿もこれから。/);
  assert.doesNotMatch(novemberStagePlanUpdate.title ?? "", /と本人が書いている/);
  assert.equal(
    latestSiteUpdates.filter(
      (update) =>
        update.sourceUrl === "https://x.com/mokoopy/status/2097938152237506926"
    ).length,
    1,
    "9/10 11月舞台の案が最新情報に重複している"
  );
  const akitaInuOmagariUpdate = latestSiteUpdates.find(
    (update) => update.id === "akita-inu-omagari-2026-09-05"
  );
  assert.ok(akitaInuOmagariUpdate, "9/5 秋田犬の最新情報が消えている");
  const akitaInuShinchanUpdate = latestSiteUpdates.find(
    (update) => update.id === "akita-inu-shinchan-2026-09-02"
  );
  assert.ok(akitaInuShinchanUpdate, "9/2 あきたいぬ／しんちゃんの最新情報が消えている");
  assert.equal(
    akitaInuShinchanUpdate.sourceUrl,
    "https://x.com/mokoopy/status/2095128310351385016"
  );
  assert.equal(akitaInuShinchanUpdate.category, "X");
  assert.equal(
    akitaInuShinchanUpdate.image?.src,
    "/images/yukako-akita-inu-shinchan-2026-09-02.jpg"
  );
  assert.equal(akitaInuShinchanUpdate.anchor, undefined);
  assert.match(akitaInuShinchanUpdate.title ?? "", /あきたいぬ/);
  assert.ok(
    existsSync(
      new URL(
        "../public/images/yukako-akita-inu-shinchan-2026-09-02.jpg",
        import.meta.url
      )
    ),
    "9/2 あきたいぬ／しんちゃんの本人写真が public/images に無い"
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) =>
        update.sourceUrl === "https://x.com/mokoopy/status/2095128310351385016"
    ).length,
    1,
    "9/2 あきたいぬ投稿が最新情報に重複している"
  );
  assert.equal(akitaInuOmagariUpdate?.anchor, "#akita-inu");
  assert.equal(
    akitaInuOmagariUpdate?.image?.src,
    "/images/yukako-omagari-shinchan-statue-2026-09-05.jpg"
  );
  assert.equal(
    akitaInuOmagariUpdate?.imageLayout,
    "contain",
    "秋田犬の縦写真が最新情報サムネイルで切り抜かれてしまう"
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) =>
        update.id === "akita-inu-omagari-2026-09-05" ||
        (update.date === "2026.9.5" &&
          update.sourceUrl === "https://www.instagram.com/p/Dc6OokunNfi/")
    ).length,
    1,
    "9/5 秋田犬の投稿が最新情報に重複している"
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) => update.date.startsWith("2026.9.5") && update.anchor === "#akita-inu"
    ).length,
    1,
    "9/5 秋田犬とフォト更新が最新情報で二重になっている"
  );
  assert.ok(
    existsSync(
      new URL(
        "../public/images/yukako-omagari-shinchan-statue-2026-09-05.jpg",
        import.meta.url
      )
    ),
    "秋田犬の本人写真が public/images に無い"
  );
  const kakunodateUpdate = latestSiteUpdates.find(
    (update) => update.id === "kakunodate-bukeyashiki-2026-09-03"
  );
  assert.ok(kakunodateUpdate, "9/3 角館の最新情報が消えている");
  assert.equal(
    kakunodateUpdate.sourceUrl,
    "https://www.instagram.com/p/Dc0xhC_lG95/"
  );
  assert.equal(kakunodateUpdate.anchor, "#kakunodate");
  assert.ok(
    existsSync(
      new URL(
        "../public/images/yukako-kakunodate-rickshaw-2026-09-03.jpg",
        import.meta.url
      )
    ),
    "角館の本人写真が public/images に無い"
  );
  const nextProduceUpdate = latestSiteUpdates.find(
    (update) =>
      update.sourceUrl === "https://x.com/mokoopy/status/2094455042506178857"
  );
  assert.ok(nextProduceUpdate, "9/1 次プロデュース舞台の最新情報が消えている");
  assert.match(nextProduceUpdate.title ?? "", /次のプロデュース舞台/);
  const omagariUpdate = latestSiteUpdates.find(
    (update) => update.id === "omagari-hanabi-2026-08-29"
  );
  assert.ok(omagariUpdate, "大曲の花火の最新情報が消えている");
  assert.equal(
    omagariUpdate.sourceUrl,
    "https://x.com/mokoopy/status/2093618569678574046"
  );
  assert.equal(
    omagariUpdate.image?.src,
    "/images/yukako-omagari-hanabi-komachi-megenai-2026-08-29.jpg"
  );
  assert.equal(omagariUpdate.anchor, "#omagari-hanabi");
  assert.ok(
    existsSync(
      new URL(
        "../public/images/yukako-omagari-hanabi-komachi-megenai-2026-08-29.jpg",
        import.meta.url
      )
    ),
    "大曲の花火の本人写真が public/images に無い"
  );
  assert.ok(
    existsSync(
      new URL(
        "../public/videos/instagram-omagari-hanabi-hiruhanabi-2026-08-29.mp4",
        import.meta.url
      )
    ),
    "大曲の花火の昼花火動画が public/videos に無い"
  );
  assert.equal(originalSongsMegUpdate.sourceUrl, originalSongsMegPost.postUrl);
  assert.equal(
    originalSongsMegUpdate.imageLayout,
    "contain",
    "縦長の歌詞カードが最新情報サムネイルで切り抜かれてしまう"
  );
  assert.equal(
    originalSongsMegUpdate.image?.src,
    "/images/yukajet/2026-08-24-mitometakunai-noni-lyrics.jpg"
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) => update.sourceUrl === originalSongsMegPost.postUrl
    ).length,
    1,
    "オリジナル楽曲②の投稿が最新情報に重複している"
  );

  // 2件目は8/19 21:09のプロデュース公演アカウント（美里のオリジナル楽曲2曲・歌詞カード2枚）。
  const originalSongsPost = gojetFeatureUpdates[1];
  assert.equal(
    originalSongsPost.postUrl,
    "https://x.com/yukako_produce/status/2090048586331676998"
  );
  assert.equal(
    originalSongsPost.anchorId,
    "gojet-original-songs-misato-2026-08-19"
  );
  assert.equal(originalSongsPost.date, "2026.8.19 21:09");
  assert.equal(originalSongsPost.imageLayout, "contain");
  assert.equal(originalSongsPost.photos?.length, 2);
  assert.equal(
    originalSongsPost.photos?.[0]?.src,
    "/images/yukajet/2026-08-19-future-rose-lyrics.jpg",
    "歌詞カードの並びが『薔薇色 → 灰色』からずれている"
  );
  assert.equal(
    originalSongsPost.photos?.[1]?.src,
    "/images/yukajet/2026-08-19-future-gray-lyrics.jpg"
  );
  assert.match(originalSongsPost.title, /『未来は薔薇色』⇄『未来は灰色』/);
  assert.match(originalSongsPost.caption, /オリジナル楽曲①/);
  assert.equal(originalSongsPost.quotedPost?.handle, "@yukako_produce");
  assert.equal(
    originalSongsPost.quotedPost?.url,
    undefined,
    "引用元投稿のURLは未確認のため設定しない"
  );
  originalSongsPost.photos?.forEach((image) => {
    assert.ok(
      existsSync(new URL(`../public${image.src}`, import.meta.url)),
      `オリジナル楽曲①の歌詞カード画像が無い: public${image.src}`
    );
  });
  const originalSongsUpdate = latestSiteUpdates.find(
    (update) => update.anchor === "#gojet-original-songs-misato-2026-08-19"
  );
  assert.ok(originalSongsUpdate, "最新情報にオリジナル楽曲①の記事が無い");
  assert.equal(originalSongsUpdate.sourceUrl, originalSongsPost.postUrl);
  assert.equal(
    originalSongsUpdate.imageLayout,
    "contain",
    "縦長の歌詞カードが最新情報サムネイルで切り抜かれてしまう"
  );
  assert.equal(
    originalSongsUpdate.image?.src,
    "/images/yukajet/2026-08-19-future-rose-lyrics.jpg"
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) => update.sourceUrl === originalSongsPost.postUrl
    ).length,
    1,
    "オリジナル楽曲①の投稿が最新情報に重複している"
  );

  // 3件目は8/10 10:36の優花子さん本人（配信視聴最終日・A/B/C班集合写真）。
  const newestPost = gojetFeatureUpdates[2];
  assert.equal(
    newestPost.postUrl,
    "https://x.com/mokoopy/status/2086627781023285249"
  );
  assert.equal(
    newestPost.anchorId,
    "gojet-streaming-viewing-final-day-2026-08-10"
  );
  assert.equal(newestPost.photos?.length, 3);
  assert.match(newestPost.title, /A・B・C班、3枚の集合写真/);
  assert.match(newestPost.caption, /何度も観てたっぷりお楽しみください/);
  newestPost.photos?.forEach((image) => {
    assert.ok(
      existsSync(new URL(`../public${image.src}`, import.meta.url)),
      `配信視聴最終日の画像ファイルが無い: public${image.src}`
    );
  });
  const popcornUpdate = latestSiteUpdates.find(
    (update) => update.id === "iburigakko-popcorn-homecoming-2026-08-17"
  );
  assert.ok(popcornUpdate, "最新情報に8/17いぶりがっこポップコーンの記事が無い");
  assert.equal(
    popcornUpdate.sourceUrl,
    "https://x.com/mokoopy/status/2089283468576608643"
  );
  assert.equal(
    popcornUpdate.image?.src,
    "/images/yukako-iburigakko-popcorn-2026-08-17.jpg"
  );
  assert.equal(popcornUpdate.imageLayout, "contain");
  assert.equal(
    latestSiteUpdates.filter(
      (update) => update.sourceUrl === popcornUpdate.sourceUrl
    ).length,
    1,
    "同じX投稿が最新情報に重複している"
  );
  const popcornOrigin = latestSiteUpdates.find(
    (update) => update.id === "iburigakko-popcorn-original-2026-01-18"
  );
  assert.ok(popcornOrigin, "最新情報に1/18いぶりがっこポップコーン元投稿が無い");
  assert.equal(popcornOrigin.date, "2026.1.18");
  assert.equal(
    popcornOrigin.sourceUrl,
    "https://x.com/mokoopy/status/2012824363620331966"
  );
  assert.equal(
    popcornOrigin.image?.src,
    "/images/yukako-iburigakko-popcorn-menu-2026-01-18.jpg"
  );
  assert.equal(popcornOrigin.imageLayout, "contain");
  assert.ok(
    existsSync(new URL(`../public${popcornOrigin.image.src}`, import.meta.url)),
    `1/18元投稿の画像ファイルが無い: public${popcornOrigin.image.src}`
  );
  assert.equal(
    latestSiteUpdates.filter(
      (update) => update.sourceUrl === popcornOrigin.sourceUrl
    ).length,
    1,
    "1/18元投稿が最新情報に重複している"
  );
  assert.notEqual(
    popcornUpdate.sourceUrl,
    popcornOrigin.sourceUrl,
    "8/17投稿と1/18元投稿のURLが同じになっている"
  );
  assert.equal(
    popcornUpdate.relatedId,
    popcornOrigin.id,
    "8/17カードから1/18元投稿への導線が無い"
  );
  assert.match(popcornOrigin.summary ?? "", /8\/17の『再び食べた』投稿につながる元投稿/);
  const { news, latestNewsListingDate } = await server.ssrLoadModule(
    "/src/data/news.ts"
  );
  const theaterStoryNews = news.find(
    (item) =>
      item.date === "2026.9.21" && item.url === "https://www.instagram.com/yoppy_777"
  );
  assert.ok(theaterStoryNews, "news.ts に9/21 劇場ストーリーズが無い");
  assert.match(theaterStoryNews.text ?? "", /次回出演は来年/);
  assert.match(theaterStoryNews.text ?? "", /11月末のプロデュース舞台/);
  assert.equal(
    news.filter(
      (item) =>
        item.date === "2026.9.21" && item.url === "https://www.instagram.com/yoppy_777"
    ).length,
    1,
    "news.ts に9/21 劇場ストーリーズが重複登録されている"
  );
  const castCallNews = news.find((item) => item.url === castCallUpdate.sourceUrl);
  assert.ok(castCallNews, "news.ts に9/15 出演者募集が無い");
  assert.equal(castCallUpdate.title, castCallNews.text, "告知本文は news.ts を正本にする");
  assert.equal(castCallNews.date, "2026.9.15");
  assert.equal(castCallNews.listedAt, "2026.9.16");
  assert.match(castCallNews.text ?? "", /出演者募集/);
  assert.match(castCallNews.text ?? "", /2026\.11\.26〜11\.30（東京）/);
  assert.match(castCallNews.text ?? "", /女性キャスト／男性キャスト／女性ダンサー/);
  assert.doesNotMatch(castCallNews.text ?? "", /11月公演決定/);
  assert.doesNotMatch(castCallNews.text ?? "", /公式|公認/);
  assert.equal(
    news.filter((item) => item.url === "https://x.com/mokoopy/status/2099829333292675102")
      .length,
    1,
    "news.ts に9/15 出演者募集が重複登録されている"
  );
  const dancerCallNews = news.find((item) => item.url === dancerCallUpdate.sourceUrl);
  assert.ok(dancerCallNews, "news.ts に9/26 女性ダンサー募集が無い");
  assert.equal(dancerCallUpdate.title, dancerCallNews.text, "9/26本文は news.ts を正本にする");
  assert.equal(dancerCallNews.date, "2026.9.26");
  assert.match(dancerCallNews.text ?? "", /女性ダンサーを引き続き募集/);
  assert.doesNotMatch(dancerCallNews.text ?? "", /公式|公認/);
  assert.equal(
    news.filter((item) => item.url === "https://x.com/mokoopy/status/2103827646480355682")
      .length,
    1,
    "news.ts に9/26 女性ダンサー募集が重複登録されている"
  );
  const missPeaceNews = news.find((item) => item.url === missPeaceUpdate.sourceUrl);
  assert.ok(missPeaceNews, "news.ts に9/11 MISS PEACE振り返りが無い");
  assert.equal(missPeaceNews.date, "2026.9.11");
  assert.match(missPeaceNews.text ?? "", /MISS PEACE/);
  assert.equal(
    news.filter((item) => item.url === "https://x.com/mokoopy/status/2098071506643480765").length,
    1,
    "news.ts に9/11 MISS PEACE振り返りが重複登録されている"
  );
  const novemberStagePlanNews = news.find((item) => item.url === novemberStagePlanUpdate.sourceUrl);
  assert.ok(novemberStagePlanNews, "news.ts に9/10 11月舞台の案が無い");
  assert.equal(novemberStagePlanNews.date, "2026.9.10");
  assert.equal(novemberStagePlanNews.listedAt, "2026.9.11");
  assert.match(novemberStagePlanNews.text ?? "", /タイトル・会場・開演は未発表/);
  assert.doesNotMatch(novemberStagePlanNews.text ?? "", /11月公演決定/);
  assert.equal(
    news.filter(
      (item) => item.url === "https://x.com/mokoopy/status/2097938152237506926"
    ).length,
    1,
    "news.ts に9/10 11月舞台の案が重複登録されている"
  );
  assert.equal(
    news.filter((item) => item.date === "2026.9.5").length,
    1,
    "news.ts に9/5秋田犬が重複登録されている"
  );
  assert.equal(
    news.filter((item) => item.url === "https://www.instagram.com/p/Dc0xhC_lG95/")
      .length,
    1,
    "news.ts に9/3角館が消えている、または重複している"
  );
  assert.equal(
    news.filter(
      (item) => item.url === "https://x.com/mokoopy/status/2095128310351385016"
    ).length,
    1,
    "news.ts に9/2 あきたいぬ／しんちゃん投稿が消えている、または重複している"
  );
  assert.equal(
    news.filter(
      (item) => item.url === "https://x.com/mokoopy/status/2093618569678574046"
    ).length,
    1,
    "news.ts に大曲の花火投稿が重複登録されている"
  );
  assert.equal(
    news.filter(
      (item) => item.url === "https://www.instagram.com/reel/DccnlfshIly/"
    ).length,
    1,
    "news.ts にあいぱく Reel が重複登録されている"
  );
  assert.equal(
    news.filter(
      (item) =>
        item.url === "https://x.com/yukako_produce/status/2091831946922045674"
    ).length,
    1,
    "news.ts にオリジナル楽曲②が重複登録されている"
  );
  assert.equal(
    news.filter(
      (item) =>
        item.url === "https://x.com/yukako_produce/status/2090048586331676998"
    ).length,
    1,
    "news.ts にオリジナル楽曲①が重複登録されている"
  );
  const popcornOriginNews = news.find(
    (item) => item.url === popcornOrigin.sourceUrl
  );
  assert.ok(popcornOriginNews, "news.ts に1/18元投稿が無い");
  assert.equal(popcornOriginNews.date, "2026.1.18");
  assert.equal(popcornOriginNews.listedAt, "2026.8.18");
  assert.equal(
    latestNewsListingDate([novemberStagePlanNews, castCallNews]),
    "2026.9.16",
    "投稿日9/15と掲載日9/16を取り違えている"
  );
  assert.equal(
    latestNewsListingDate([castCallNews, { ...castCallNews, date: "2026.9.17", listedAt: "2026.9.18" }]),
    "2026.9.18",
    "新しい記事の掲載日を反映できない"
  );
  const streamingFinalUpdate = latestSiteUpdates.find(
    (update) => update.anchor === "#gojet-streaming-viewing-final-day-2026-08-10"
  );
  assert.ok(streamingFinalUpdate, "最新情報から配信視聴最終日の記事が消えている");
  assert.equal(streamingFinalUpdate.sourceUrl, newestPost.postUrl);

  // 4件目は8/9の優花子さん本人（8/10までの配信・感想投稿の呼びかけ）。
  const streamingMessagePost = gojetFeatureUpdates[3];
  assert.equal(
    streamingMessagePost.postUrl,
    "https://x.com/mokoopy/status/2086455342796603727?s=12"
  );
  assert.equal(
    streamingMessagePost.anchorId,
    "gojet-streaming-viewing-ended-2026-08-09"
  );
  assert.equal(streamingMessagePost.photos?.length, 2);
  assert.equal(streamingMessagePost.ctaLabel, "Xで元の投稿を見る");
  assert.match(streamingMessagePost.body, /2026年8月10日をもって終了しました/);
  streamingMessagePost.photos?.forEach((image) => {
    assert.ok(
      existsSync(new URL(`../public${image.src}`, import.meta.url)),
      `8/9配信案内の画像ファイルが無い: public${image.src}`
    );
  });
  const streamingMessageUpdate = latestSiteUpdates.find(
    (update) => update.anchor === "#gojet-streaming-viewing-ended-2026-08-09"
  );
  assert.ok(streamingMessageUpdate, "最新情報から8/9配信案内の記事が消えている");
  assert.equal(streamingMessageUpdate.sourceUrl, streamingMessagePost.postUrl);

  // 5件目は8/8 9:25の優花子さん本人（JETの妹・メグ役紹介）。
  const megCastIntroPost = gojetFeatureUpdates[4];
  assert.equal(
    megCastIntroPost.postUrl,
    "https://x.com/mokoopy/status/2085885102899507709?s=12"
  );
  assert.equal(
    megCastIntroPost.anchorId,
    "gojet-yukako-meg-cast-intro-2026-08-08"
  );
  assert.equal(megCastIntroPost.date, "2026.8.8 9:25");
  assert.equal(megCastIntroPost.photos?.length, 2);
  assert.match(megCastIntroPost.title, /JETの妹・メグ/);
  assert.match(megCastIntroPost.body, /感情の乗った歌声/);
  megCastIntroPost.photos?.forEach((image) => {
    assert.ok(
      existsSync(new URL(`../public${image.src}`, import.meta.url)),
      `8/8メグ役紹介の画像ファイルが無い: public${image.src}`
    );
  });
  const megCastIntroUpdate = latestSiteUpdates.find(
    (update) => update.anchor === "#gojet-yukako-meg-cast-intro-2026-08-08"
  );
  assert.ok(megCastIntroUpdate, "最新情報からメグ役紹介の記事が消えている");
  assert.equal(megCastIntroUpdate.sourceUrl, megCastIntroPost.postUrl);

  // 続いて8/3 21:52の優花子さん本人（配信最終案内）、8/3 20:40の沼尾さん。
  const previousNewestPost = gojetFeatureUpdates[5];
  assert.equal(
    previousNewestPost.postUrl,
    "https://x.com/mokoopy/status/2084261233344016471"
  );
  assert.equal(
    previousNewestPost.anchorId,
    "gojet-yukako-final-call-quote-2026-08-03"
  );
  assert.equal(
    previousNewestPost.quotedPost?.url,
    "https://x.com/yukako_produce/status/2084256242856587746"
  );
  assert.match(previousNewestPost.title, /載せていない見所がありすぎる/);

  const newestCastPost = gojetFeatureUpdates[6];
  assert.equal(
    newestCastPost.postUrl,
    "https://x.com/mayuka_pinkcha/status/2084243063141179760"
  );
  assert.equal(
    newestCastPost.anchorId,
    "gojet-numao-mayuka-c-girls-2026-08-03"
  );
  assert.equal(newestCastPost.photos?.length, 3);
  assert.match(newestCastPost.title, /メグから見た早紀とC班ガールズ/);

  const before = getGojetStatus(new Date("2026-07-22T23:59:59+09:00"));
  assert.deepEqual(before, { phase: "before", daysLeft: 1 });
  assert.equal(
    renderToStaticMarkup(
      createElement(GojetPerformancePanel, {
        now: new Date("2026-07-22T23:59:59+09:00")
      })
    ),
    ""
  );

  const opening = getGojetStatus(new Date("2026-07-23T00:00:00+09:00"));
  assert.equal(opening.phase, "today");
  assert.equal(opening.remainingPerformances, 13);
  const openingHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-23T00:00:00+09:00")
    })
  );
  assert.match(openingHtml, /本日の公演/);
  assert.match(openingHtml, /15:30/);
  assert.match(openingHtml, /A班/);
  assert.match(openingHtml, /残り13公演/);
  assert.match(openingHtml, /来場チケット/);
  assert.match(openingHtml, /配信チケット/);
  assert.match(openingHtml, /id="gojet-live-panel"/);
  assert.match(openingHtml, /scroll-mt-32/);

  const todayNextHtml = renderToStaticMarkup(
    createElement(TodayNextPanel, {
      todayEvents: [],
      now: new Date("2026-07-23T13:06:00+09:00")
    })
  );
  assert.match(todayNextHtml, /今日の出演/);
  assert.match(todayNextHtml, /7\/23（木）/);
  assert.match(todayNextHtml, /19:00/);
  assert.match(todayNextHtml, /B班/);
  assert.match(todayNextHtml, /JET役/);
  assert.match(todayNextHtml, /次の出演/);
  assert.match(todayNextHtml, /7\/24（金）/);
  assert.match(todayNextHtml, /12:00/);
  assert.match(todayNextHtml, /C班/);
  assert.match(todayNextHtml, /早紀役/);
  assert.match(todayNextHtml, /出演班：B班・JET役 ／ C班・早紀役/);
  assert.doesNotMatch(todayNextHtml, /2026年7月23日（木）〜27日（月）/);

  const doubleAppearanceHtml = renderToStaticMarkup(
    createElement(TodayNextPanel, {
      todayEvents: [],
      now: new Date("2026-07-24T10:00:00+09:00")
    })
  );
  assert.match(doubleAppearanceHtml, /12:00/);
  assert.match(doubleAppearanceHtml, /15:30/);
  assert.match(doubleAppearanceHtml, /C班/);
  assert.match(doubleAppearanceHtml, /B班/);

  const beforeQuickNavHtml = renderToStaticMarkup(
    createElement(QuickNav, {
      now: new Date("2026-07-22T23:59:59+09:00")
    })
  );
  assert.doesNotMatch(beforeQuickNavHtml, /href="#gojet-live-panel"/);

  const todayQuickNavHtml = renderToStaticMarkup(
    createElement(QuickNav, {
      now: new Date("2026-07-24T12:00:00+09:00")
    })
  );
  assert.match(todayQuickNavHtml, /href="#gojet-live-panel"/);
  assert.match(todayQuickNavHtml, /本日の公演/);
  assert.ok(
    todayQuickNavHtml.indexOf('href="#gojet-live-panel"') <
      todayQuickNavHtml.indexOf('href="#today"')
  );

  const afterFirstStart = getGojetStatus(
    new Date("2026-07-23T15:30:01+09:00")
  );
  assert.equal(afterFirstStart.phase, "today");
  assert.equal(afterFirstStart.remainingPerformances, 12);

  const beforeFinalStartHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-27T19:59:59+09:00")
    })
  );
  assert.match(beforeFinalStartHtml, /残り1公演/);
  assert.match(
    beforeFinalStartHtml,
    /data-ticket-tone="primary"[^>]*>[\s\S]*?来場チケット[\s\S]*?<\/a>/
  );
  assert.match(
    beforeFinalStartHtml,
    /data-ticket-tone="secondary"[^>]*>[\s\S]*?配信チケット[\s\S]*?<\/a>/
  );

  // 最終日のLIVEは開演20:15（当初20:00から15分繰り下げ）。
  const afterFinalStartHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-27T20:15:01+09:00")
    })
  );
  assert.match(afterFinalStartHtml, /残り0公演/);
  assert.match(afterFinalStartHtml, /本日の全公演は開演済みです/);
  assert.match(
    afterFinalStartHtml,
    /data-ticket-tone="secondary"[^>]*>[\s\S]*?来場チケット[\s\S]*?<\/a>/
  );
  assert.match(
    afterFinalStartHtml,
    /data-ticket-tone="primary"[^>]*>[\s\S]*?配信チケット[\s\S]*?<\/a>/
  );

  const closingNightHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-27T23:59:59+09:00")
    })
  );
  assert.match(closingNightHtml, /本日の公演/);
  assert.match(closingNightHtml, /残り0公演/);

  const archiveHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-28T00:00:00+09:00")
    })
  );
  assert.match(archiveHtml, /アーカイブ配信は8\/10（月）まで/);
  assert.match(archiveHtml, /3,700円/);
  assert.match(archiveHtml, /id="gojet-live-panel"/);
  assert.match(archiveHtml, /scroll-mt-32/);

  const archiveQuickNavHtml = renderToStaticMarkup(
    createElement(QuickNav, {
      now: new Date("2026-07-28T00:00:00+09:00")
    })
  );
  assert.doesNotMatch(archiveQuickNavHtml, /href="#gojet-live-panel"/);

  const archiveLastMinute = getGojetStatus(
    new Date("2026-08-10T23:59:59+09:00")
  );
  assert.equal(archiveLastMinute.phase, "archive");

  const ended = getGojetStatus(new Date("2026-08-11T00:00:00+09:00"));
  assert.deepEqual(ended, { phase: "ended" });
  assert.equal(
    renderToStaticMarkup(
      createElement(GojetPerformancePanel, {
        now: new Date("2026-08-11T00:00:00+09:00")
      })
    ),
    ""
  );

  // --- 公演ライブステータス判定（開演時刻＋想定上演時間 durationMinutes=100 での目安表示） ---
  // 公式案内の上演時間変更（1時間20分→1時間40分＝カーテンコール込み約100分）を反映。
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T11:00:00+09:00"),
      "2026-07-24",
      "12:00",
      100
    ),
    "before"
  );
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T11:40:00+09:00"),
      "2026-07-24",
      "12:00",
      100
    ),
    "soon"
  );
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T12:20:00+09:00"),
      "2026-07-24",
      "12:00",
      100
    ),
    "live"
  );
  // 12:00 C班 → 12:00〜13:40 は「上演中」（終演直前の境界も上演中を維持）
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T13:40:00+09:00"),
      "2026-07-24",
      "12:00",
      100
    ),
    "live"
  );
  // 13:40を過ぎたら「終演」
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T13:41:00+09:00"),
      "2026-07-24",
      "12:00",
      100
    ),
    "ended"
  );
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T15:40:00+09:00"),
      "2026-07-24",
      "15:30",
      100
    ),
    "live"
  );
  // 15:30 B班 → 15:30〜17:10 は「上演中」
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T17:10:00+09:00"),
      "2026-07-24",
      "15:30",
      100
    ),
    "live"
  );
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T19:20:00+09:00"),
      "2026-07-24",
      "19:00",
      100
    ),
    "live"
  );
  // 19:00 A班 → 19:00〜20:40 は「上演中」
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-24T20:40:00+09:00"),
      "2026-07-24",
      "19:00",
      100
    ),
    "live"
  );
  for (const time of ["12:00", "15:30", "19:00"]) {
    assert.equal(
      getPerformanceLiveStatus(
        new Date("2026-07-24T21:00:00+09:00"),
        "2026-07-24",
        time,
        100
      ),
      "ended"
    );
  }

  // 前日・翌日の公演には影響しない（対象日以外で「上演中」を出さない）
  assert.equal(
    getPerformanceLiveStatus(
      new Date("2026-07-25T12:20:00+09:00"),
      "2026-07-24",
      "12:00",
      100
    ),
    "ended"
  );

  const day0724 = getGojetStatus(new Date("2026-07-24T12:20:00+09:00"));
  assert.equal(day0724.phase, "today");
  const summaryLive = summarizeGojetDayLiveStatus(
    new Date("2026-07-24T12:20:00+09:00"),
    day0724.day
  );
  assert.equal(summaryLive.live?.time, "12:00");
  assert.equal(summaryLive.live?.team, "C班");
  assert.equal(summaryLive.next?.time, "15:30");
  assert.equal(summaryLive.allEnded, false);

  const summaryAllEnded = summarizeGojetDayLiveStatus(
    new Date("2026-07-24T21:00:00+09:00"),
    day0724.day
  );
  assert.equal(summaryAllEnded.live, null);
  assert.equal(summaryAllEnded.next, null);
  assert.equal(summaryAllEnded.allEnded, true);

  // GojetPerformancePanel: カードのステータス表示・見出し付近の上演中インジケーター
  const livePanelHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-24T12:20:00+09:00")
    })
  );
  assert.match(livePanelHtml, /現在、12:00 C班を上演中/);
  assert.match(livePanelHtml, /上演中/);
  assert.match(livePanelHtml, /まもなく開演|開演前/);
  assert.match(livePanelHtml, /公演時間をもとにした目安表示です/);

  const beforeNextPanelHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, {
      now: new Date("2026-07-24T13:41:00+09:00")
    })
  );
  assert.match(beforeNextPanelHtml, /次の公演/);
  assert.match(beforeNextPanelHtml, /15:30/);
  assert.match(beforeNextPanelHtml, /B班/);
  assert.match(beforeNextPanelHtml, /終演/);

  // PriorityBanner: トップのお知らせバーの動的テキスト
  const bannerBeforeHtml = renderToStaticMarkup(
    createElement(PriorityBanner, {
      now: new Date("2026-07-24T11:00:00+09:00")
    })
  );
  assert.match(bannerBeforeHtml, /次回は12:00〜 C班公演/);

  const bannerLiveHtml = renderToStaticMarkup(
    createElement(PriorityBanner, {
      now: new Date("2026-07-24T12:20:00+09:00")
    })
  );
  assert.match(bannerLiveHtml, /C班ただいま上演中！ 次回15:30〜B班/);

  const bannerLiveOnlyHtml = renderToStaticMarkup(
    createElement(PriorityBanner, {
      now: new Date("2026-07-24T19:20:00+09:00")
    })
  );
  assert.match(bannerLiveOnlyHtml, /ただいま #ゆかJET A班 上演中！/);

  const bannerEndedHtml = renderToStaticMarkup(
    createElement(PriorityBanner, {
      now: new Date("2026-07-24T21:00:00+09:00")
    })
  );
  assert.match(bannerEndedHtml, /本日の #ゆかJET 公演は終了しました/);

  // --- 配信申込の〆切（2026-08-03T23:59:59+09:00）と、A・B・C班カードの重複表示 ---
  const { NowProducingSection } = await server.ssrLoadModule(
    "/src/components/NowProducingSection.tsx"
  );
  const { GojetFinaleReportSection } = await server.ssrLoadModule(
    "/src/components/GojetFinaleReportSection.tsx"
  );
  const { gojetFeatureUpdates: displayUpdates } = await server.ssrLoadModule(
    "/src/data/gojetFeatureUpdates.ts"
  );
  const { gojetFeatureUpdates: sourceUpdates } = await server.ssrLoadModule(
    "/src/data/gojetPromo.ts"
  );
  const { events } = await server.ssrLoadModule("/src/data/events.ts");

  // 終演時刻のない複数日公演を最終日の朝に終了扱いにせず、カレンダーにも推測の時刻を出さない。
  const { isEventPast: isGoldenGlassPast, getEventsForDay: goldenGlassEventsForDay } = await server.ssrLoadModule("/src/lib/date.ts");
  const { googleCalendarUrl: goldenGlassCalendarUrl } = await server.ssrLoadModule("/src/lib/share.ts");
  const goldenGlass = events.find((event) => event.id === "yukako-golden-glass-2026-11");
  assert.ok(goldenGlass);
  assert.equal(isGoldenGlassPast(goldenGlass, new Date("2026-11-30T23:59:59+09:00")), false);
  assert.equal(isGoldenGlassPast(goldenGlass, new Date("2026-12-01T00:00:01+09:00")), true);
  assert.equal(goldenGlassEventsForDay(events, "2026-11", 30).filter(event => event.id === goldenGlass.id).length, 1);
  assert.equal(goldenGlassEventsForDay(events, "2026-12", 1).filter(event => event.id === goldenGlass.id).length, 0);
  assert.equal(new URL(goldenGlassCalendarUrl(goldenGlass)).searchParams.get("dates"), "20261126/20261201");
  assert.doesNotMatch([goldenGlass.displayDate, goldenGlass.summary, ...goldenGlass.badges].join(" "), /受付中/);
  assert.match(goldenGlass.summary, /12月20日（日）23:59に終了/);
  const nextStage = events.find(event => event.id === "yukako-stage-2027-02-20");
  assert.ok(nextStage);
  assert.equal(nextStage.startAt, "2027-02-20");
  assert.equal(nextStage.venue, undefined);
  assert.equal(new URL(goldenGlassCalendarUrl(nextStage)).searchParams.get("dates"), "20270220/20270221");
  assert.equal(isGoldenGlassPast(nextStage, new Date("2027-02-20T23:59:59+09:00")), false);
  assert.equal(isGoldenGlassPast(nextStage, new Date("2027-02-21T00:00:01+09:00")), true);
  const { streamSchedule } = await server.ssrLoadModule("/src/data/streamSchedule.ts");
  for (const slot of streamSchedule) {
    const dayOfStream = renderToStaticMarkup(createElement(TodayNextPanel, {
      todayEvents: [], nextEvent: nextStage, now: new Date(slot.date + "T12:00:00+09:00")
    }));
    assert.match(dayOfStream, /SHOWROOM配信/);
    assert.match(dayOfStream, /href="#showroom"/);
    assert.ok(dayOfStream.includes(slot.time));
    assert.doesNotMatch(dayOfStream, /今日は予定なし/);
  }
  const timedFixture = { ...goldenGlass, endAt: "2026-11-30T21:00:00+09:00" };
  assert.equal(isGoldenGlassPast(timedFixture, new Date("2026-11-30T20:59:59+09:00")), false);
  assert.equal(isGoldenGlassPast(timedFixture, new Date("2026-11-30T21:00:01+09:00")), true);

  const gojetEvent = events.find((event) => event.id === "yukajet-gojet-2026-07");
  assert.ok(gojetEvent, "#ゆかJET のイベントデータが見つからない");

  const beforeDeadline = new Date("2026-08-03T23:59:58+09:00");
  const afterDeadline = new Date("2026-08-04T00:00:00+09:00");
  const afterViewingDeadline = new Date("2026-08-11T00:00:00+09:00");
  const orderFormHref = 'href="https://docs.google.com/forms/';

  // 1. 〆切1秒前：配信申込CTAが出ている
  const producingBeforeHtml = renderToStaticMarkup(
    createElement(NowProducingSection, { event: gojetEvent, now: beforeDeadline })
  );
  assert.ok(
    producingBeforeHtml.includes(orderFormHref),
    "〆切前は配信申込フォームへのCTAが表示されるべき"
  );
  assert.match(producingBeforeHtml, /配信チケットを申し込む/);
  assert.match(
    producingBeforeHtml,
    /配信チケットの申し込みは8月3日（月）まで/
  );

  // 2. 〆切後：申込CTAだけが消え、投稿・引用元・視聴期限の案内は残る
  const producingAfterHtml = renderToStaticMarkup(
    createElement(NowProducingSection, { event: gojetEvent, now: afterDeadline })
  );
  assert.ok(
    !producingAfterHtml.includes(orderFormHref),
    "〆切後に配信申込フォームへのCTAが残っている"
  );
  assert.doesNotMatch(producingAfterHtml, /配信チケットを申し込む/);
  assert.match(producingAfterHtml, /配信チケットの申し込みは終了。視聴は8月10日（月）まで/);
  // 初期表示は先頭9件。8/24のオリジナル楽曲②が加わり、8/2のB班キャスト紹介
  // （2083895403389555175 / 2083560994169889115）は「もっと見る」の中へ移動した。
  for (const keptUrl of [
    "https://x.com/yukako_produce/status/2091831946922045674",
    "https://x.com/yukako_produce/status/2090048586331676998",
    "https://x.com/mokoopy/status/2084261233344016471",
    "https://x.com/yukako_produce/status/2084256242856587746",
    "https://x.com/mokoopy/status/2083944200119476437",
    "https://x.com/yukako_produce/status/2083938076452434371",
    "https://x.com/mokoopy/status/2083896120812720278",
    "https://x.com/yukako_produce/status/2083560056470323653"
  ]) {
    assert.ok(
      producingAfterHtml.includes(keptUrl),
      `〆切後も残すべき投稿リンクが消えている: ${keptUrl}`
    );
  }

  // 2b. 8/11以降：配信終了を明示し、期限切れの購入CTAを表示しない。
  const producingClosedHtml = renderToStaticMarkup(
    createElement(NowProducingSection, {
      event: gojetEvent,
      now: afterViewingDeadline
    })
  );
  assert.doesNotMatch(producingClosedHtml, /チケット予約/);
  assert.doesNotMatch(producingClosedHtml, /配信チケットを申し込む/);
  assert.doesNotMatch(producingClosedHtml, /カレンダーに追加/);
  assert.match(producingClosedHtml, /#ゆかJET 活動の軌跡/);
  assert.match(producingClosedHtml, /応援メニューの記録を見る/);
  assert.match(
    producingClosedHtml,
    /配信視聴は2026年8月10日をもって終了しました/
  );
  assert.ok(
    producingClosedHtml.includes(
      "https://x.com/mokoopy/status/2086455342796603727?s=12"
    )
  );
  assert.ok(
    producingClosedHtml.includes(
      "/images/yukajet/2026-08-09-yukako-streaming-message-four-cast.jpg"
    )
  );
  assert.ok(
    producingClosedHtml.includes(
      "/images/yukajet/2026-08-09-yukako-streaming-message-six-cast.jpg"
    )
  );
  // 既存動画・Drive動画も〆切後に消えない
  // （一覧の初期表示は先頭6件なので、動画の保持はデータ側で確認する）
  const displayMedia = new Set(
    displayUpdates.flatMap((update) =>
      [update.video?.src, update.video?.poster, update.embeddedVideo?.src].filter(
        Boolean
      )
    )
  );
  for (const media of [
    "/videos/yukajet-a-team-character-intro-2026-08-01.mp4",
    "/videos/yukajet-b-team-character-intro-2026-08-01.mp4",
    "/videos/yukajet-cban-cast-2026-07-13.mp4",
    "/videos/yukajet-c-team-character-intro-2026-08-01.mp4",
    "/images/yukajet/2026-08-01-a-team-character-intro-poster.jpg",
    "/images/yukajet/2026-08-01-b-team-character-intro-poster.jpg",
    "/images/yukako-yukajet-cban-cast-video-poster-2026-07-13.jpg",
    "https://drive.google.com/file/d/1Gq7dSABc559mD_tpibBMLIwih6pkxg1I/preview",
    "https://drive.google.com/file/d/1X3-NYAOQ-Lx7GW9W_T8lG0bTG4SVdgOx/preview"
  ]) {
    assert.ok(
      displayMedia.has(media),
      `一覧から動画・ポスターが消えている: ${media}`
    );
  }

  // 3. A・B・C班で同じ動画カードが二重表示されない
  for (const videoSrc of [
    "/videos/yukajet-a-team-character-intro-2026-08-01.mp4",
    "/videos/yukajet-b-team-character-intro-2026-08-01.mp4",
    "/videos/yukajet-c-team-character-intro-2026-08-01.mp4",
    "/videos/yukajet-cban-cast-2026-07-13.mp4"
  ]) {
    const shown = displayUpdates.filter(
      (update) => update.video?.src === videoSrc
    );
    assert.equal(
      shown.length,
      1,
      `一覧に同じ動画のカードが${shown.length}件ある: ${videoSrc}`
    );
  }
  // 一覧の代表カードは本人（@mokoopy）の引用投稿
  for (const [videoSrc, expectedPostUrl] of [
    [
      "/videos/yukajet-a-team-character-intro-2026-08-01.mp4",
      "https://x.com/mokoopy/status/2083896120812720278"
    ],
    [
      "/videos/yukajet-b-team-character-intro-2026-08-01.mp4",
      "https://x.com/mokoopy/status/2083895403389555175"
    ],
    [
      "/videos/yukajet-cban-cast-2026-07-13.mp4",
      "https://x.com/mokoopy/status/2083894429962977371"
    ]
  ]) {
    const card = displayUpdates.find((update) => update.video?.src === videoSrc);
    assert.equal(card.postUrl, expectedPostUrl);
    assert.ok(card.quotedPost?.url, "代表カードに引用元の公式投稿URLが必要");
  }

  // 4. 保持必須の投稿URLが元データにも残っている
  const sourceUrls = new Set(
    sourceUpdates.flatMap((update) =>
      [update.postUrl, update.quotedPost?.url].filter(Boolean)
    )
  );
  for (const requiredUrl of [
    "https://x.com/yukako_produce/status/2083763241877217706",
    "https://x.com/yukako_produce/status/2083560994169889115",
    "https://x.com/yukako_produce/status/2083560056470323653"
  ]) {
    assert.ok(
      sourceUrls.has(requiredUrl),
      `元データから投稿が消えている: ${requiredUrl}`
    );
  }

  // 5. アンカーIDの重複がない
  const anchorIds = displayUpdates.map((update) => update.anchorId);
  assert.equal(
    new Set(anchorIds).size,
    anchorIds.length,
    "#ゆかJET カードのアンカーIDが重複している"
  );

  // 6. Instagram完走レポート：〆切後は申込ボタンだけ消し、写真・動画・Instagram導線は残す
  const finaleBeforeHtml = renderToStaticMarkup(
    createElement(GojetFinaleReportSection, { now: beforeDeadline })
  );
  assert.match(finaleBeforeHtml, /配信チケットを申し込む/);
  assert.match(finaleBeforeHtml, /配信申込は8\/3まで/);

  const finaleAfterHtml = renderToStaticMarkup(
    createElement(GojetFinaleReportSection, { now: afterDeadline })
  );
  assert.doesNotMatch(finaleAfterHtml, /配信チケットを申し込む/);
  assert.ok(!finaleAfterHtml.includes(orderFormHref));
  assert.match(finaleAfterHtml, /配信チケットの申し込みは終了・視聴は8月10日まで/);
  assert.match(finaleAfterHtml, /配信は8\/10まで視聴可能/);
  assert.match(finaleAfterHtml, /8月10日まで視聴できます/);
  assert.ok(finaleAfterHtml.includes("https://www.instagram.com/p/DbiZ7_MlKIt/"));

  const finaleClosedHtml = renderToStaticMarkup(
    createElement(GojetFinaleReportSection, { now: afterViewingDeadline })
  );
  assert.doesNotMatch(finaleClosedHtml, /配信チケットを申し込む/);
  assert.match(finaleClosedHtml, /配信は8\/10をもって終了/);
  assert.match(
    finaleClosedHtml,
    /配信終了・視聴期間は2026年8月10日をもって終了/
  );
  assert.match(finaleClosedHtml, /現在、視聴期間は終了しています/);
  // 写真・動画は自己ホスト。外部（Googleドライブ）へは依存しない。
  for (const asset of [
    "/images/yukajet/2026-08-02-finale-a-team.jpg",
    "/images/yukajet/2026-08-02-finale-b-team.jpg",
    "/images/yukajet/2026-08-02-finale-c-team.jpg",
    "/videos/yukajet-finale-a-team-2026-08-02.mp4",
    "/videos/yukajet-finale-b-team-2026-08-02.mp4",
    "/videos/yukajet-finale-c-team-2026-08-02.mp4"
  ]) {
    assert.ok(
      finaleAfterHtml.includes(asset),
      `完走レポートの自己ホスト素材が消えている: ${asset}`
    );
    assert.ok(
      existsSync(new URL(`../public${asset}`, import.meta.url)),
      `完走レポートの素材ファイルが無い: public${asset}`
    );
  }
  assert.ok(
    !finaleAfterHtml.includes("drive.google.com"),
    "完走レポートにGoogleドライブへの依存が残っている"
  );

  // 7. 上部のアーカイブ配信パネル
  const archiveBeforeDeadlineHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, { now: beforeDeadline })
  );
  assert.match(archiveBeforeDeadlineHtml, /配信チケット/);
  assert.ok(archiveBeforeDeadlineHtml.includes(orderFormHref));

  const archiveAfterDeadlineHtml = renderToStaticMarkup(
    createElement(GojetPerformancePanel, { now: afterDeadline })
  );
  assert.ok(!archiveAfterDeadlineHtml.includes(orderFormHref));
  assert.match(
    archiveAfterDeadlineHtml,
    /配信チケットの申し込みは終了。視聴は8\/10（月）までです。/
  );
  assert.match(archiveAfterDeadlineHtml, /アーカイブ配信は8\/10（月）まで/);
  assert.match(archiveAfterDeadlineHtml, /href="#gojet-finale-report"/);

  // 8. トップのお知らせバー
  const bannerArchiveBeforeHtml = renderToStaticMarkup(
    createElement(PriorityBanner, { now: beforeDeadline })
  );
  assert.match(
    bannerArchiveBeforeHtml,
    /配信チケットの申し込みは8\/3（月）まで/
  );

  const bannerArchiveAfterHtml = renderToStaticMarkup(
    createElement(PriorityBanner, { now: afterDeadline })
  );
  assert.ok(!bannerArchiveAfterHtml.includes(orderFormHref));
  assert.match(
    bannerArchiveAfterHtml,
    /配信チケットの申し込みは終了・視聴は8\/10（月）まで/
  );

  // 9. Miss Grand Japan FINAL（8/10 16:00 開演）
  //    開演前はチケット導線あり、開演後はチケット導線だけ消えて告知・投稿リンクは残る。
  const { MissGrandJapanManagementSection } = await server.ssrLoadModule(
    "/src/components/MissGrandJapanManagementSection.tsx"
  );
  const { missGrandJapanFinal } = await server.ssrLoadModule(
    "/src/data/missGrandJapanManagement.ts"
  );

  const beforeFinal = new Date("2026-08-10T15:59:00+09:00");
  const afterFinal = new Date("2026-08-10T16:00:01+09:00");

  const mgjBeforeHtml = renderToStaticMarkup(
    createElement(MissGrandJapanManagementSection, { now: beforeFinal })
  );
  assert.ok(
    mgjBeforeHtml.includes(missGrandJapanFinal.ticketUrl),
    "開演前なのにMGJ FINALのチケット導線が無い"
  );
  assert.match(mgjBeforeHtml, /チケット申し込みフォームへ/);
  assert.ok(mgjBeforeHtml.includes(missGrandJapanFinal.ticketNote));
  assert.doesNotMatch(mgjBeforeHtml, /公式TICKET/);

  const mgjAfterHtml = renderToStaticMarkup(
    createElement(MissGrandJapanManagementSection, { now: afterFinal })
  );
  assert.ok(
    !mgjAfterHtml.includes(missGrandJapanFinal.ticketUrl),
    "開演後もMGJ FINALのチケット導線が残っている"
  );
  assert.doesNotMatch(mgjAfterHtml, /チケット申し込みフォームへ/);
  assert.ok(mgjAfterHtml.includes(missGrandJapanFinal.endedNote));
  // 告知画像・投稿写真・元投稿への導線は開演後も残す
  const mgjImages = [
    missGrandJapanFinal.heroImage,
    missGrandJapanFinal.ticketImage,
    missGrandJapanFinal.yukakoPost.image,
    missGrandJapanFinal.report.image
  ];
  for (const image of mgjImages) {
    assert.ok(
      mgjAfterHtml.includes(image.src),
      `開演後にMGJ FINALの画像が消えている: ${image.src}`
    );
    assert.ok(
      existsSync(new URL(`../public${image.src}`, import.meta.url)),
      `MGJ FINALの画像ファイルが無い: public${image.src}`
    );
  }
  assert.ok(mgjAfterHtml.includes(missGrandJapanFinal.officialPostUrl));
  assert.doesNotMatch(mgjAfterHtml, /立ちます。/);
  assert.match(mgjAfterHtml, /立ちました。/);
  assert.ok(mgjAfterHtml.includes(missGrandJapanFinal.yukakoPost.contextLabel));
  assert.ok(mgjAfterHtml.includes(missGrandJapanFinal.yukakoPost.dateLabel));
  const report = missGrandJapanFinal.report;
  assert.ok(mgjAfterHtml.includes(report.postUrl), "開催後報告のX投稿への導線が無い");
  assert.ok(mgjAfterHtml.includes(report.archiveUrl), "開催後報告のYouTubeアーカイブ導線が無い");
  assert.ok(
    mgjAfterHtml.includes(`youtube-nocookie.com/embed/${report.youtubeVideoId}`),
    "開催後報告のYouTube埋め込みが無い"
  );
  assert.ok(mgjAfterHtml.includes(report.archiveEmbedTitle), "YouTube埋め込みにtitleが無い");
  assert.doesNotMatch(mgjAfterHtml, /autoplay/);
  assert.ok(mgjAfterHtml.includes(`Photo: ${report.photoCredit}`));
  assert.ok(mgjAfterHtml.includes(report.title));
  assert.ok(mgjAfterHtml.includes(report.badge));
  assert.ok(mgjAfterHtml.includes(report.postCtaLabel));
  assert.ok(mgjAfterHtml.includes(report.archiveCtaLabel));
  assert.doesNotMatch(
    mgjAfterHtml,
    /いいね|リポスト|ブックマーク|表示数/,
    "変動する反応数を掲載している"
  );

  // 優花子さん本人の投稿ブロック（写真・中身・本人への導線）は開演前後とも出す
  for (const [label, html] of [
    ["開演前", mgjBeforeHtml],
    ["開演後", mgjAfterHtml]
  ]) {
    const post = missGrandJapanFinal.yukakoPost;
    assert.ok(html.includes(post.postUrl), `${label}に優花子さんの投稿への導線が無い`);
    assert.ok(html.includes(post.profileUrl), `${label}に優花子さんのXへの導線が無い`);
    assert.ok(html.includes(post.image.src), `${label}に優花子さんの投稿写真が無い`);
    assert.ok(html.includes(post.title), `${label}に投稿の見出しが無い`);
    for (const line of post.handwritten) {
      assert.ok(html.includes(line), `${label}に画像の書き込み「${line}」が無い`);
    }
  }

  // 引用は出典とセットで出す（誰の言葉か分からない「」を作らない）
  assert.ok(
    mgjBeforeHtml.includes(missGrandJapanFinal.quote) &&
      mgjBeforeHtml.includes(missGrandJapanFinal.quoteSource),
    "MGJ FINAL の引用に出典が付いていない"
  );

  // events.ts の同じ公演と日時がずれていないか（二重管理の検算）
  const mgjEvent = events.find((event) => event.id === "miss-grand-japan-2026-final-mc");
  assert.ok(mgjEvent, "events.ts に miss-grand-japan-2026-final-mc が無い");
  assert.equal(
    new Date(mgjEvent.startAt).getTime(),
    new Date(missGrandJapanFinal.startsAt).getTime(),
    "MGJ FINAL の開演時刻が events.ts と missGrandJapanFinal でずれている"
  );
  assert.ok(mgjEvent.endAt, "MGJ FINAL に表示上の終了境界が無い");
  assert.ok(
    new Date(mgjEvent.endAt).getTime() > new Date(mgjEvent.startAt).getTime(),
    "MGJ FINAL が開演時刻と同時に終了扱いになる"
  );

  const novemberCastCall = events.find(
    (event) => event.id === "yukako-produce-2026-11-cast-call"
  );
  assert.equal(
    novemberCastCall,
    undefined,
    "出演者募集は本人出演が未確認のため events.ts に入れない"
  );
  assert.ok(
    !events.some(
      (event) =>
        event.links.some(
          (link) =>
            link.url === "https://x.com/mokoopy/status/2099829333292675102" ||
            link.url === "https://x.com/mokoopy/status/2103827646480355682" ||
            link.url === "https://x.com/yukako_produce/status/2099831161489084736"
        )
    ),
    "出演者募集を予定カードへ入れない"
  );
  assert.ok(
    !gojetFeatureUpdates.some(
      (update) =>
        update.postUrl === "https://x.com/mokoopy/status/2099829333292675102" ||
        update.postUrl === "https://x.com/mokoopy/status/2103827646480355682" ||
        update.postUrl === "https://x.com/yukako_produce/status/2099831161489084736"
    ),
    "出演者募集を #ゆかJET 第1弾アーカイブへ混ぜない"
  );

  // 10. トップの「最新情報」記事にも、本人投稿の写真と記事内導線を出す。
  const { LatestUpdatesSection } = await server.ssrLoadModule(
    "/src/components/LatestUpdatesSection.tsx"
  );
  const { siteUpdates } = await server.ssrLoadModule("/src/data/siteUpdates.ts");
  const mgjUpdate = siteUpdates.find(
    (update) => update.id === "miss-grand-japan-final-mc-2026-08-08"
  );
  assert.ok(mgjUpdate, "最新情報にMGJ FINALの記事が無い");
  assert.equal(
    mgjUpdate.image?.src,
    "/images/miss-grand-japan/yukako-mgj-2026-final-members-2026-08-08.jpg"
  );
  assert.equal(mgjUpdate.imageLayout, "contain");
  assert.equal(mgjUpdate.anchor, "#miss-grand-japan-final");
  const mgjReportUpdate = siteUpdates.find(
    (update) => update.id === "miss-grand-japan-final-report-2026-08-23"
  );
  assert.ok(mgjReportUpdate, "最新情報にMGJ FINAL開催後報告の記事が無い");
  assert.equal(mgjReportUpdate.date, "2026.8.23 22:00");
  assert.equal(mgjReportUpdate.image?.src, missGrandJapanFinal.report.image.src);
  assert.equal(mgjReportUpdate.imageLayout, "contain");
  assert.equal(mgjReportUpdate.anchor, "#miss-grand-japan-final");
  assert.equal(mgjReportUpdate.sourceUrl, missGrandJapanFinal.report.postUrl);
  assert.equal(
    siteUpdates.filter(
      (update) => update.sourceUrl?.split("?")[0] === missGrandJapanFinal.report.postUrl
    ).length,
    1,
    "8/23のX投稿が最新情報に重複している"
  );
  // 新着が増えても、過去記事を初期3枚へ強制するテストにはしない。
  const fixtureUpdates = [castCallUpdate, mgjNextUpdate, missPeaceUpdate];
  const latestUpdatesHtml = renderToStaticMarkup(createElement(LatestUpdatesSection, { updates: fixtureUpdates }));
  assert.ok(latestUpdatesHtml.includes("Body &amp; Soul"));
  assert.ok(latestUpdatesHtml.includes('href="#mgj-next-body-and-soul-2026-09-12"'));
  assert.ok(latestUpdatesHtml.includes("https://www.instagram.com/reel/DIoCRxxTKMS/"));
  assert.ok(latestUpdatesHtml.includes("出演者募集"));
  assert.ok(latestUpdatesHtml.includes("https://x.com/mokoopy/status/2099829333292675102"));
  assert.ok(latestUpdatesHtml.includes("MISS PEACE"));
  assert.ok(latestUpdatesHtml.includes("https://x.com/mokoopy/status/2098071506643480765"));
  assert.ok(!latestUpdatesHtml.includes("11月公演決定"));
  assert.ok(latestUpdatesHtml.includes("sm:object-contain"));
  assert.match(latestUpdatesHtml, /9\/15時点で、タイトル・会場・開演は未発表/);
  assert.ok(latestUpdatesHtml.includes('href="https://x.com/yukako_produce/status/2099831161489084736" target="_blank" rel="noopener noreferrer"'));
  assert.equal(latestUpdatesHtml.split('href="https://x.com/mokoopy/status/2099829333292675102"').length - 1, 1);
  assert.equal(latestUpdatesHtml.split('href="https://x.com/yukako_produce/status/2099831161489084736"').length - 1, 1);
  const futureFixture = {
    id: "newer-news-fixture", date: "2026.9.17", category: "X", title: "新しい記事のテスト",
    sourceUrl: "https://example.com/newer-news-fixture"
  };
  const afterNewNewsHtml = renderToStaticMarkup(createElement(LatestUpdatesSection, {
    updates: [futureFixture, ...fixtureUpdates]
  }));
  assert.ok(afterNewNewsHtml.includes(futureFixture.sourceUrl));
  assert.ok(!afterNewNewsHtml.includes(castCallUpdate.sourceUrl), "同カテゴリの新着追加後も9/15記事を先頭に固定している");
  assert.match(afterNewNewsHtml, /過去の更新をすべて見る（残り1件）/);
  // 実際に App が使うのは NewsBar ではなく PriorityBanner。
  const currentBannerHtml = renderToStaticMarkup(createElement(PriorityBanner, { now: new Date("2026-09-17T09:00:00+09:00") }));
  const currentHref = latestSiteUpdates[0].anchor || latestSiteUpdates[0].sourceUrl;
  const escapedHref = renderToStaticMarkup(createElement("a", { href: currentHref })).match(/href="[^"]*"/)?.[0];
  assert.ok(escapedHref && currentBannerHtml.includes(escapedHref), "PriorityBanner が実データの最新記事を参照していない");
  const { AkitaInuTourSection } = await server.ssrLoadModule(
    "/src/components/AkitaInuTourSection.tsx"
  );
  const akitaInuHtml = renderToStaticMarkup(createElement(AkitaInuTourSection));
  assert.ok(akitaInuHtml.includes("https://www.instagram.com/p/Dc6OokunNfi/"));
  assert.ok(
    akitaInuHtml.includes("https://x.com/mokoopy/status/2095128310351385016"),
    "秋田犬セクションに 9/2 X 投稿へのリンクが無い"
  );
  assert.ok(
    akitaInuHtml.includes("yukako-omagari-shinchan-welcome-2026-09-05.jpg"),
    "秋田犬セクションに大仙市歓迎ボードの写真が無い"
  );
  const { KakunodateTourSection } = await server.ssrLoadModule(
    "/src/components/KakunodateTourSection.tsx"
  );
  const kakunodateHtml = renderToStaticMarkup(createElement(KakunodateTourSection));
  assert.ok(kakunodateHtml.includes("https://www.instagram.com/p/Dc0xhC_lG95/"));
  assert.ok(
    kakunodateHtml.includes("https://x.com/mokoopy/status/2095487887819395429"),
    "角館セクションに X 案内投稿へのリンクが無い"
  );
  assert.ok(
    kakunodateHtml.includes("yukako-kakunodate-forest-smile-2026-09-03.jpg"),
    "角館セクションに緑の中で微笑む写真が無い"
  );
  const { newYearPhotos } = await server.ssrLoadModule("/src/data/newYearPhotos.ts");
  const { galleryPhotos, galleryUpdate, recentGalleryPhotos } = await server.ssrLoadModule("/src/data/photos.ts");
  const newYearUrl = "https://www.instagram.com/yoppy_777/p/DhqEw5cmVsZ/";
  // 元投稿の公開時刻は 2027-01-01T15:00:26Z（日本時間では1月2日）。
  const newYearPostDateJst = "2027.1.2";
  const newYearUpdates = latestSiteUpdates.filter(update => update.sourceUrl === newYearUrl);
  assert.equal(newYearUpdates.length, 1, "お正月のNEWSとギャラリー更新をまとめる");
  assert.equal(newYearUpdates[0].date, newYearPostDateJst, "新着では日本時間の投稿日を表示");
  assert.equal(galleryUpdate.date, newYearPostDateJst, "ギャラリーも元投稿の日本時間の日付を表示");
  assert.equal(newYearUpdates[0].anchor, "#new-year-2027");
  assert.deepEqual(newYearPhotos.map(photo => photo.src),
    [1, 2, 3, 4].map(i => `/images/yukako-new-year-2027-01-01-${i}.jpg`));
  assert.deepEqual(newYearUpdates[0].image, newYearPhotos[3]);
  const { PhotoGallerySection } = await server.ssrLoadModule("/src/components/PhotoGallerySection.tsx");
  const { NewYearAlbum } = await server.ssrLoadModule("/src/components/NewYearAlbum.tsx");
  const albumHtml = renderToStaticMarkup(createElement(NewYearAlbum));
  const galleryHtml = renderToStaticMarkup(createElement(PhotoGallerySection));
  assert.ok(albumHtml.includes('id="new-year-2027"') && albumHtml.includes(newYearUrl));
  assert.ok(galleryHtml.includes('href="#new-year-2027"'), "人物ギャラリーから別のアルバムへ移動できる");
  for (const photo of newYearPhotos) {
    assert.ok(existsSync(`public${photo.src}`) && photo.alt && albumHtml.includes(`src="${photo.src}"`));
  }
  for (const food of newYearPhotos.slice(0, 3)) {
    assert.ok(!galleryHtml.includes(food.src), "料理の写真は人物ギャラリーの外に置く");
  }
  assert.deepEqual(galleryPhotos.filter(photo => photo.src.includes("yukako-new-year-2027-")),
    [newYearPhotos[3]], "人物スライドにはクッキーを手にした4枚目だけを追加");
  assert.ok(galleryPhotos.length >= 180, "既存のギャラリー写真を維持");
  assert.equal(recentGalleryPhotos.length, 26);
  assert.deepEqual(galleryPhotos[0], newYearPhotos[3]);
  assert.equal(galleryPhotos[1].src, "/images/yukako-2026-nov-dec/yukako-2026-12-26-2315-01.jpg");
  assert.equal(galleryPhotos[2].src, "/images/yukako-2026-nov-dec/yukako-2026-12-22-2059-01.jpg");
  assert.deepEqual(galleryPhotos.slice(0, recentGalleryPhotos.length), recentGalleryPhotos);
  assert.equal(new Set(recentGalleryPhotos.map(photo => photo.src)).size, 26);
  assert.ok(!galleryPhotos.some(photo => photo.src.endsWith("12-15-1959-02.jpg")), "朝食写真は投稿内だけに載せる");
  const previousGalleryPhotos = galleryPhotos.slice(recentGalleryPhotos.length);
  assert.deepEqual(previousGalleryPhotos.slice(0, 4).map(photo => photo.src), [
    "/images/yukako-golden-glass-offshot-2026-10-23-01.webp",
    "/images/yukako-golden-glass-rehearsal-2026-10-22-01.webp",
    "/images/yukako-golden-glass-rehearsal-2026-10-22-02.webp",
    "/images/yukako-golden-glass-rehearsal-2026-10-22-03.webp"
  ]);
  assert.ok(!galleryPhotos.some(photo => photo.src.includes("character-guide")), "告知資料を人物ギャラリーに混ぜない");
  assert.equal(
    previousGalleryPhotos[4]?.src,
    "/images/yukako-october-portrait-2026-10-01.jpg",
    "既存ギャラリーに10/1 海辺ポートレート写真が無い"
  );
  assert.equal(
    previousGalleryPhotos[5]?.src,
    "/images/yukako-summer-portrait-2026-09-25.jpg",
    "既存ギャラリーに9/25 海辺ポートレート写真が無い"
  );
  assert.equal(
    previousGalleryPhotos[6]?.src,
    "/images/yukako-theater-arms-open-story-2026-09-21.jpg",
    "既存ギャラリーから9/21 劇場ストーリーズ写真が消えている"
  );
  assert.equal(
    previousGalleryPhotos[7]?.src,
    "/images/baby-shark/baby-shark-hetty-with-babyshark-2026-09-18.jpg",
    "既存ギャラリーから9/18 ベイビーシャーク ヘッティー写真が消えている"
  );
  assert.equal(
    previousGalleryPhotos[8]?.src,
    "/images/yukako-mgj-miss-peace-reflection-2026-09-11.jpg",
    "既存ギャラリーから9/11 MISS PEACE振り返りの写真が消えている"
  );
  assert.equal(
    previousGalleryPhotos[11]?.src,
    "/images/yukako-omagari-shinchan-statue-2026-09-05.jpg",
    "既存ギャラリーにしんちゃん像の写真が無い"
  );
  assert.ok(
    galleryPhotos.some(
      (photo) => photo.src === "/images/yukako-kakunodate-forest-smile-2026-09-03.jpg"
    ),
    "ギャラリーから角館の写真が消えている"
  );
  assert.ok(
    galleryPhotos.some(
      (photo) => photo.src === "/images/yukako-akita-inu-shinchan-2026-09-02.jpg"
    ),
    "ギャラリーから 9/2 あきたいぬ／しんちゃんの写真が消えている"
  );
  // 9/5 秋田犬が Instagram 枠を取るため、角館・あいぱく Reel はカード3枚の外へ。データは残す。
  assert.ok(
    latestSiteUpdates.some(
      (update) => update.sourceUrl === "https://www.instagram.com/reel/DccnlfshIly/"
    ),
    "あいぱく Reel が最新情報データから消えている"
  );
  // 9/2 投稿が X 枠を取るため、9/1 次プロデュース舞台と大曲の花火はカード3枚の外へ。
  // データは news / 上の omagariUpdate で確認。
  // MGJ FINAL開催後報告も同様（上の mgjReportUpdate で確認）。

  // BABY SHARK Story は Instagram カテゴリ枠をあいぱく Reel に譲り、「すべて見る」側へ。
  assert.ok(
    siteUpdates.some(
      (update) =>
        update.date === "2026.8.21" &&
        update.sourceUrl === "https://www.instagram.com/yoppy_777" &&
        (update.title ?? "").includes("大垣・福山・久留米")
    ),
    "8/21 BABY SHARK Story が最新情報データから消えている"
  );
  // 最新情報の記事と、MGJ FINALセクション内の投稿ブロックは同じX投稿を指す。
  // news.ts にも同じURLの項目があるので、siteUpdates 側で1件に畳まれていることを見る。
  const yukakoPostUrl = missGrandJapanFinal.yukakoPost.postUrl;
  assert.ok(yukakoPostUrl, "MGJ FINAL に優花子さんの投稿URLが無い");
  assert.equal(
    siteUpdates.filter((update) => update.sourceUrl?.split("?")[0] === yukakoPostUrl).length,
    1,
    "同じX投稿が最新情報に重複している"
  );
  assert.equal(mgjUpdate.sourceUrl, yukakoPostUrl, "最新情報の記事が別の投稿を指している");

  // 11. 初回訪問向け：ヒーローは次の出演を出し、終了済み公演を現行公演のように見せない。
  const { Hero } = await server.ssrLoadModule("/src/components/Hero.tsx");
  const { EventCard } = await server.ssrLoadModule("/src/components/EventCard.tsx");
  const { eventSchemaStatus } = await server.ssrLoadModule("/src/lib/date.ts");
  const { searchFaqs, searchIntents } = await server.ssrLoadModule(
    "/src/data/searchFaq.ts"
  );
  const babySharkOgaki = events.find((event) => event.id === "babyshark-live-2026-08-22");
  const mgjFinalEvent = events.find((event) => event.id === "miss-grand-japan-2026-final-mc");
  assert.ok(babySharkOgaki, "大垣公演が events.ts に無い");
  assert.ok(mgjFinalEvent, "MGJ FINAL が events.ts に無い");

  const heroWithNextHtml = renderToStaticMarkup(
    createElement(Hero, {
      nextEvent: babySharkOgaki,
      socialLinks: [
        {
          label: "SHOWROOM",
          handle: "秋田の優花子",
          url: "https://www.showroom-live.com/room/profile?room_id=347571",
          kind: "showroom",
          description: "SHOWROOM"
        }
      ]
    })
  );
  assert.match(heroWithNextHtml, /次の出演/);
  assert.match(heroWithNextHtml, /Baby Shark 大垣/);
  assert.match(heroWithNextHtml, /出演予定を見る/);
  assert.match(heroWithNextHtml, /最新情報を見る/);
  assert.match(heroWithNextHtml, /href="#schedule"/);
  assert.match(heroWithNextHtml, /href="#updates"/);
  assert.doesNotMatch(heroWithNextHtml, /#ゆかJET \/ 公演情報を見る/);
  assert.doesNotMatch(heroWithNextHtml, /今日の予定を見る/);

  const heroWithoutNextHtml = renderToStaticMarkup(
    createElement(Hero, { socialLinks: [] })
  );
  assert.match(heroWithoutNextHtml, /発表があり次第ここに載せます/);
  assert.match(heroWithoutNextHtml, /これまでの歩みを見る/);
  assert.doesNotMatch(heroWithoutNextHtml, /次の出演/);

  const afterQuickNavHtml = renderToStaticMarkup(
    createElement(QuickNav, {
      now: new Date("2026-08-14T12:00:00+09:00")
    })
  );
  assert.match(afterQuickNavHtml, /href="#schedule"/);
  assert.match(afterQuickNavHtml, /ゆかJET/);
  const visibleNav = afterQuickNavHtml.split("<button")[0];
  for (const section of ["schedule", "updates", "gallery", "highlights"]) {
    assert.ok(visibleNav.includes(`href="#${section}"`), `もっとを開かずに ${section} へ移動できること`);
  }
  assert.ok(
    afterQuickNavHtml.indexOf('href="#schedule"') <
      afterQuickNavHtml.indexOf('href="#next"'),
    "終了後のモバイルナビで、出演予定より先に#ゆかJETへ誘導している"
  );

  const snapshotNow = new Date("2026-08-14T12:00:00+09:00");
  const pastEventHtml = renderToStaticMarkup(
    createElement(EventCard, { event: mgjFinalEvent, now: snapshotNow })
  );
  assert.match(pastEventHtml, />終了</);
  assert.doesNotMatch(pastEventHtml, /チケット予約/);
  assert.doesNotMatch(pastEventHtml, />NEXT</);

  const upcomingEventHtml = renderToStaticMarkup(
    createElement(EventCard, {
      event: babySharkOgaki,
      isNext: true,
      now: snapshotNow
    })
  );
  assert.match(upcomingEventHtml, />NEXT</);
  assert.match(upcomingEventHtml, /チケット予約/);
  assert.doesNotMatch(upcomingEventHtml, />終了</);

  assert.equal(
    eventSchemaStatus(mgjFinalEvent, snapshotNow),
    "https://schema.org/EventCompleted"
  );
  assert.equal(
    eventSchemaStatus(babySharkOgaki, snapshotNow),
    "https://schema.org/EventScheduled"
  );

  const ticketFaq = searchFaqs.find((faq) => faq.question === "チケットはどこで買える？");
  const yukajetFaq = searchFaqs.find((faq) => faq.question === "#ゆかJET とは何ですか？");
  assert.equal(ticketFaq?.href, "#schedule");
  assert.match(ticketFaq?.answer ?? "", /受付・視聴を終了しました/);
  assert.match(yukajetFaq?.answer ?? "", /上演され/);
  assert.doesNotMatch(yukajetFaq?.answer ?? "", /上演されます/);
  assert.equal(searchIntents[0]?.href, "#schedule");

  console.log("gojet-status tests OK");
} finally {
  await server.close();
}
