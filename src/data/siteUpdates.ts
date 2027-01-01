import { goldenGlassPostPhotos } from "./goldenGlassPhotos";
import { winterPostPhotos } from "./winterPostPhotos";
import { gojetFeatureUpdates } from "./gojetFeatureUpdates";
import { news } from "./news";
import { galleryUpdate } from "./photos";
import { newYearPhotos, newYearPostUrl } from "./newYearPhotos";
import siteContent from "./siteContent.json";
import { isReusableInstagramProfileUrl } from "../lib/sourceUrl";

// トップの「最新情報」セクション用に、各所へ散らばった更新情報を1本の時系列リストへ集約する。
// 元データ（news / gojetFeatureUpdates など）は書き換えず、ここで読み取って変換するだけ。
export type SiteUpdate = {
  id: string;
  date: string; // "2026.7.15" 形式（newsには "2026.6" のような日なしもある）
  category: string;
  title: string;
  summary?: string;
  image?: { src: string; alt: string };
  imageLayout?: "portrait-preview" | "contain";
  // 元投稿（X / Instagram など）への外部リンク
  sourceUrl?: string;
  embedXPost?: boolean;
  // 同じ告知を補う別アカウントの出典。独立した更新カードにはしない。
  additionalSource?: { url: string; label: string };
  // サイト内で詳しく読めるセクションへのアンカー
  anchor?: string;
  // 最新情報カードから、そのセクション内のより具体的な位置へ直接飛ばす場合だけ指定する。
  detailAnchor?: string;
  // 同じ話題の別投稿へ、カード内だけ小さな導線を出すとき使う。featured判定には使わない。
  relatedId?: string;
};

const datePrefixParts = (date: string) => {
  const match = date.match(
    /^(\d{4})\.(\d{1,2})(?:\.(\d{1,2}))?(?:\s+(\d{1,2}):(\d{2}))?/
  );
  if (!match) return undefined;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3] ?? 1),
    hour: Number(match[4] ?? 0),
    minute: Number(match[5] ?? 0)
  };
};

const parseDate = (date: string) => {
  const parts = datePrefixParts(date);
  if (!parts) return 0;
  const { year, month, day, hour, minute } = parts;
  return (((year * 100 + month) * 100 + day) * 100 + hour) * 100 + minute;
};

// 並び替え用の parseDate と違い、日数差を測れる実時刻（ミリ秒）を返す。
// "2026.6" のように日がない表記はその月の1日として扱い、解釈できないものは undefined。
export const updateTimestamp = (date: string): number | undefined => {
  const parts = datePrefixParts(date);
  if (!parts) return undefined;
  const { year, month, day, hour, minute } = parts;
  return Date.UTC(
    year,
    month - 1,
    day,
    hour,
    minute
  );
};

const normalizeUrl = (url: string) => url.split("?")[0].replace(/\/$/, "");

const sourcePlatform = (url: string) => {
  if (url.includes("x.com") || url.includes("twitter.com")) return "X";
  if (url.includes("instagram.com")) return "Instagram";
  if (url.includes("showroom-live.com")) return "SHOWROOM";
  return "リンク先";
};

// 専用セクションを持つ単発トピック。本文は各セクションが持つため、ここは見出しと導線のみ。
const standaloneUpdatesAll: SiteUpdate[] = [
  {
    id: "next-destination-part1-listed-2026-09-28",
    date: "2026.9.28",
    category: "出演作品",
    title: "主演ショートドラマ『次の目的地』前編・後編を掲載",
    summary: "ふたりドライブ。produced by NEXTAGE。前後編を元のTikTokプレーヤーで。",
    sourceUrl: "https://www.tiktok.com/@short_drama00/video/7689265805757893909",
    anchor: "#next-destination"
  },
  {
    id: "theater-next-year-story-2026-09-21",
    date: "2026.9.21",
    category: "Instagram",
    title: "「次回出演は来年♪みんな来てね😊」——11月末はプロデュース舞台",
    summary:
      "直近では11月末のプロデュース舞台。「頑張るぞ〜✨（凄い作品レベルです）」",
    image: {
      src: "/images/yukako-theater-arms-open-story-2026-09-21.jpg",
      alt: "赤い客席の劇場ステージ上で、白いキャップに黒い服、両手を大きく広げて立つ吉井優花子さん。画面中央に次回出演は来年、直近では11月末のプロデュース舞台の文字"
    },
    imageLayout: "contain",
    sourceUrl: "https://www.instagram.com/yoppy_777"
  },
  {
    id: "mgj-next-body-and-soul-2026-09-18",
    date: "2026.9.18",
    category: "MGJ NEXT",
    title: "アラサーの本気で『Body & Soul』——3人のダンス",
    summary:
      "「ど素人がSPEEDさんのBody&Soulを踊りました」。TaTaさん、優花子さん、MEIKOさんの3人。「何歳でも人生楽しもう」",
    image: {
      src: "/images/yukako-mgj-next-body-and-soul-2026-09-18.jpg",
      alt: "屋外で3人が両手を上げて踊る縦位置の動画サムネイル。画面中央にBodyの文字"
    },
    imageLayout: "contain",
    sourceUrl: "https://www.instagram.com/reel/DdbLANUy4Aj/",
    anchor: "#latest-reel"
  },
  {
    id: "baby-shark-fukuyama-kurume-2026-09-18",
    date: "2026.9.18",
    category: "Instagram",
    title: "「8月は大垣でみんなに会えてとっても嬉しかったよ」——次は福山と久留米",
    summary:
      "9月19日（土）ふくやま芸術文化ホール リーデンローズ、9月20日（日）久留米シティプラザ。①11:30／②14:00、2回目はお見送り有。🐚ヘッティー＆パール",
    image: {
      src: "/images/baby-shark/baby-shark-hetty-with-babyshark-2026-09-18.jpg",
      alt: "赤いスパンコールのヤドカリ衣装で、ベイビーシャークの着ぐるみと並んで微笑む吉井優花子さん"
    },
    imageLayout: "contain",
    sourceUrl: "https://www.instagram.com/p/DdbEOcelBoI/",
    anchor: "#baby-shark-live"
  },
  {
    id: "miss-grand-japan-miss-peace-reflection-2026-09-11",
    date: "2026.9.11 00:30",
    category: "Miss Grand Japan",
    title: "MISS GRAND JAPANから1年——「MISS PEACE」と今につながる経験",
    summary:
      "2025年の日本大会で思いやりの心を評価された「MISS PEACE」。当時の経験や出会った仲間が、今の活力になっていると振り返りました。",
    image: {
      src: "/images/yukako-mgj-miss-peace-reflection-2026-09-11.jpg",
      alt: "赤を基調としたステージ衣装で、片腕を上げてポーズを取る女性"
    },
    imageLayout: "contain",
    sourceUrl: "https://x.com/mokoopy/status/2098071506643480765"
  },
  {
    id: "akita-inu-omagari-2026-09-05",
    date: "2026.9.5",
    category: "Instagram",
    title: "「秋田・大曲で秋田犬になりました」——#大曲の花火",
    summary:
      "秋田犬の被り物で。大仙市は野原ひろしの実家がある設定のまち。しんちゃんともツーショット。",
    image: {
      src: "/images/yukako-omagari-shinchan-statue-2026-09-05.jpg",
      alt: "秋田犬の着ぐるみを着たクレヨンしんちゃんの像の隣で、同じ被り物をして指さす吉井優花子さん"
    },
    imageLayout: "contain",
    sourceUrl: "https://www.instagram.com/p/Dc6OokunNfi/",
    anchor: "#akita-inu"
  },
  {
    id: "kakunodate-bukeyashiki-2026-09-03",
    date: "2026.9.3",
    category: "Instagram",
    title: "「自然が気持ち良い」——#大曲の花火 ツアー初日",
    summary:
      "角館の武家屋敷を人力車で。緑の中での撮影と、顔はめパネルも。",
    image: {
      src: "/images/yukako-kakunodate-rickshaw-2026-09-03.jpg",
      alt: "赤いシートの人力車に並んで座る吉井優花子さん"
    },
    imageLayout: "contain",
    sourceUrl: "https://www.instagram.com/p/Dc0xhC_lG95/",
    anchor: "#kakunodate"
  },
  {
    id: "akita-inu-shinchan-2026-09-02",
    date: "2026.9.2 21:34",
    category: "X",
    title: "「あきたいぬ🐕🐾 / しんちゃんと📸」",
    summary: "秋田犬の被り物で、しんちゃん像と。",
    image: {
      src: "/images/yukako-akita-inu-shinchan-2026-09-02.jpg",
      alt: "秋田犬の被り物をし、同じ秋田犬の着ぐるみを着たしんちゃん像の横で両手を上げて微笑む吉井優花子さん"
    },
    sourceUrl: "https://x.com/mokoopy/status/2095128310351385016"
  },
  {
    id: "omagari-hanabi-2026-08-29",
    date: "2026.8.29 17:35",
    category: "X",
    title: "「しったげめんけべ？✨」——#大曲の花火",
    summary:
      "こまちめげないTシャツを指さして。秋田・大曲の昼花火も。",
    image: {
      src: "/images/yukako-omagari-hanabi-komachi-megenai-2026-08-29.jpg",
      alt: "ピンクの『こまちめげない』Tシャツの文字を指さして微笑む吉井優花子さん"
    },
    sourceUrl: "https://x.com/mokoopy/status/2093618569678574046",
    anchor: "#omagari-hanabi"
  },
  {
    id: "miss-grand-japan-final-report-2026-08-23",
    date: "2026.8.23 22:00",
    category: "Miss Grand Japan",
    title: "MCとして届けたFINAL——MISS GRAND JAPAN 2026を終えて",
    summary:
      "MISS GRAND JAPAN 2026 / MR GAY JAPAN 2026 FINALが無事終了。MCを務めた優花子さんがサポートへの感謝を伝え、公式YouTubeの大会アーカイブを案内しました。",
    image: {
      src: "/images/miss-grand-japan/yukako-mgj-2026-final-mc-stage-2026-08-10.jpg",
      alt: "MISS GRAND JAPAN & MR GAY JAPAN 2026 FINALのステージで、ゴールド系のロングドレス姿でマイクを持つ吉井優花子さん"
    },
    imageLayout: "contain",
    sourceUrl: "https://x.com/mokoopy/status/2091511016077377631",
    anchor: "#miss-grand-japan-final",
    detailAnchor: "#miss-grand-japan-final-report"
  },
  {
    id: "iburigakko-popcorn-homecoming-2026-08-17",
    date: "2026.8.17",
    category: "X",
    title: "秋田帰省で、あの『いぶりがっこポップコーン』を再び🍿",
    summary:
      "以前大きな反響を呼んだあのポップコーンを、帰省中に。取り上げてくれた記事は、本人のリプ欄へ。",
    image: {
      src: "/images/yukako-iburigakko-popcorn-2026-08-17.jpg",
      alt: "AL☆VEシアターのポップコーン紙袋を持って微笑む吉井優花子さん"
    },
    imageLayout: "contain",
    sourceUrl: "https://x.com/mokoopy/status/2089283468576608643",
    relatedId: "iburigakko-popcorn-original-2026-01-18"
  },
  {
    id: "iburigakko-popcorn-original-2026-01-18",
    date: "2026.1.18",
    category: "X",
    title: "秋田の映画館には『いぶりがっこ味のポップコーン』があるんです🍿",
    summary:
      "メニュー表に並ぶ“いぶりがっこ”。大きな反響を呼んだ話題の出発点で、8/17の『再び食べた』投稿につながる元投稿。",
    image: {
      src: "/images/yukako-iburigakko-popcorn-menu-2026-01-18.jpg",
      alt: "109 CINEMASのポップコーンメニュー。フレーバーに塩、キャラメル、ハーフ＆ハーフ、いぶりがっこが並び、価格は300円"
    },
    imageLayout: "contain",
    sourceUrl: "https://x.com/mokoopy/status/2012824363620331966"
  },
  {
    id: "miss-grand-japan-final-mc-2026-08-08",
    date: "2026.8.8",
    category: "Miss Grand Japan",
    title: "8/10、日本代表が決まるステージへ——吉井優花子さんがMC",
    summary:
      "MISS GRAND JAPAN / MR GAY JAPAN 2026 FINAL。8月10日（月）16:00、ヒューリックホール東京で司会を務めます。",
    image: {
      src: "/images/miss-grand-japan/yukako-mgj-2026-final-members-2026-08-08.jpg",
      alt: "MISS GRAND JAPANとMR GAY JAPANの2025年日本代表、OB・OG会代表と写る吉井優花子さん。画像内に「司会を務めます」「大会は8月10日」の文字"
    },
    imageLayout: "contain",
    sourceUrl: "https://x.com/mokoopy/status/2086075435927138676",
    anchor: "#miss-grand-japan-final"
  },
  {
    id: "gojet-finale-report-2026-08-02",
    date: "2026.8.2",
    category: "#ゆかJET",
    title: "A・B・C班、そしてLIVEまで——初プロデュース #ゆかJET 完走",
    summary:
      "全班と千秋楽LIVEまで無事に完走。3班の集合写真と3本の動画、約20曲を披露したLIVEの熱気、配信情報をまとめました。",
    image: {
      src: "/images/yukajet/2026-08-02-finale-c-team.jpg",
      alt: "アメリカンダイナー風のセットの前で三角形のポーズを取る#ゆかJET C班の集合写真。下部に「ゆかJET」のロゴと「C班ではガールズの早紀 歌ダンスがたくさん♪」の文字が入っている"
    },
    sourceUrl:
      "https://www.instagram.com/p/DbiZ7_MlKIt/?img_index=5&igsh=MW91b25wN2o3dW92Yg==",
    anchor: "#gojet-finale-report"
  },
  {
    id: "miss-grand-japan-management-2026-06-07",
    date: "2026.6.7",
    category: "Miss Grand Japan",
    title: "ミス・グランド・ジャパン「代表補佐／運営マネジメント」に就任",
    summary:
      "2026年度より、大会運営全体のマネジメントと体制強化を担当。参加者一人ひとりの挑戦に寄り添いながら、大会のさらなるレベルアップを支えます。",
    image: {
      src: "/images/miss-grand-japan/yukako-miss-grand-japan-management-2026-01.jpg",
      alt: "白い衣装を着た吉井優花子さんの宣材写真。ミス・グランド・ジャパン代表補佐／運営マネジメント就任発表"
    },
    imageLayout: "portrait-preview",
    sourceUrl: "https://www.instagram.com/p/DZSK68wgVm4/?igsh=ZDY4YTQ3a2M5bHcz",
    anchor: "#miss-grand-japan-management"
  },
  {
    id: "gojet-shiina-message-2026-07-19",
    date: "2026.7.19",
    category: "#ゆかJET",
    title: "最後まで一緒に、楽しく誠実に——仲間と育てる #ゆかJET",
    summary:
      "C班・あかね役のしいなさんから寄せられた尊敬の言葉と、優花子さんからの感謝。集合動画には、最後の『GO,JET!』出演へ向かうカンパニーの温かな空気も。",
    image: {
      src: "/images/yukako-yukajet-shiina-message-story-2026-07-19-web.jpg",
      alt: "C班・あかね役のしいなさんが寄せたメッセージと、吉井優花子さんが感謝を添えたInstagramストーリーズ"
    },
    imageLayout: "portrait-preview",
    anchor: "#gojet-shiina-message"
  },
  {
    id: "gojet-hair-2026-07-15",
    date: "2026.7.15",
    category: "#ゆかJET",
    title: "#ゆかJETのためにピンクブラウンへ！早紀役に寄せた新ヘア",
    summary:
      "#ゆかJETの早紀役に合わせて、髪色をピンクブラウンへ。役作りへの想いと、公演を見届けてほしいというメッセージが届けられました。",
    image: {
      src: "/images/yukako-pink-brown-hair-2026-07-15.jpg",
      alt: "#ゆかJETの早紀役に合わせたピンクブラウンの髪色を披露する吉井優花子さん"
    },
    sourceUrl: "https://x.com/mokoopy/status/2077393070140821844",
    anchor: "#gojet-hair-update"
  },
  {
    id: "gojet-yell-card-2026-07-14",
    date: "2026.7.14",
    category: "#ゆかJET",
    title: "エールカードで優花子さんに応援を届けよう💌",
    summary:
      "劇場に掲示されるエールカードは、公演後にキャストからのメッセージ付きで返送。購入期限は7/25（土）23:59。",
    sourceUrl: "https://x.com/mokoopy/status/2076998431831433567",
    anchor: "#gojet-yell-card"
  },
  {
    id: "mgj-next-body-and-soul-2026-09-12",
    date: "2026.9.12",
    category: "MGJ NEXT",
    title: "MGJ NEXTで『Body & Soul』——3人のダンスRepost",
    summary:
      "TaTaさん、吉井優花子さん、千葉サラさんの3人でSPEED『Body & Soul』。元投稿は2025年4月19日。",
    image: {
      src: "/images/yukako-mgj-next-body-and-soul-2026-09-12.jpg",
      alt: "スタジオで3人がダンスする縦位置の動画サムネイル"
    },
    imageLayout: "contain",
    sourceUrl: "https://www.instagram.com/reel/DIoCRxxTKMS/",
    anchor: "#mgj-next-body-and-soul-2026-09-12"
  },
  {
    id: "latest-instagram-reel",
    date: siteContent.latestInstagram.publishedAt,
    category: "Instagram",
    title: siteContent.latestInstagram.title,
    summary:
      "秋田のアイスイベント「あいぱく® AKITA 2026」へ。食べた4種類と、西武秋田店での開催情報はリールで。#PR",
    sourceUrl: siteContent.latestInstagram.reelUrl,
    anchor: "#previous-instagram-reel"
  },
  {
    id: "gallery-update",
    date: galleryUpdate.date,
    category: "フォト",
    title: galleryUpdate.note,
    anchor: galleryUpdate.url.startsWith("#") ? galleryUpdate.url : undefined,
    sourceUrl: galleryUpdate.url.startsWith("#") ? undefined : galleryUpdate.url
  }
];

// 同じ日付で、同じアンカーまたは同じ元投稿を持つフォト更新は、最新情報カードを二重にしない。
// ギャラリー自体の New 表示は photos.ts の galleryUpdate が担う。
const standaloneUpdates: SiteUpdate[] = standaloneUpdatesAll.filter((update) => {
  if (update.id !== "gallery-update") return true;
  const url = update.sourceUrl && normalizeUrl(update.sourceUrl);
  if (url && news.some((item) => item.date === update.date && normalizeUrl(item.url) === url)) return false;
  return !standaloneUpdatesAll.some((other) => {
    if (other.id === "gallery-update") return false;
    if (!other.date.startsWith(update.date.split(" ")[0])) return false;
    const sameAnchor = Boolean(other.anchor) && other.anchor === update.anchor;
    const sameSource =
      Boolean(other.sourceUrl) &&
      Boolean(update.sourceUrl) &&
      normalizeUrl(other.sourceUrl ?? "") === normalizeUrl(update.sourceUrl ?? "");
    return sameAnchor || sameSource;
  });
});

const gojetUpdates: SiteUpdate[] = gojetFeatureUpdates.map((update, index) => ({
  id: update.anchorId ?? `gojet-feature-${index}`,
  date: update.date,
  category: "#ゆかJET",
  title: update.title,
  summary: update.body,
  image:
    update.photo ??
    update.photos?.[0] ??
    (update.video
      ? { src: update.video.poster, alt: update.video.label }
      : undefined),
  // 歌詞カードなど、切り抜くと読めない画像だけ元データ側で contain を指定する。
  imageLayout: update.imageLayout,
  sourceUrl: update.postUrl,
  // NowProducingSection側でハッシュ対象を自動展開するため、固有アンカーを維持する。
  anchor: update.anchorId ? `#${update.anchorId}` : "#next"
}));

// news はトピックが gojetFeatureUpdates や単発セクションと重なるものがあるため、同じ元投稿URLは除外する
const knownUrls = new Set(
  [...standaloneUpdates, ...gojetUpdates]
    .map((update) => update.sourceUrl)
    .filter(
      (url): url is string => Boolean(url) && !isReusableInstagramProfileUrl(url)
    )
    .map(normalizeUrl)
);

const standaloneCoversNews = (item: (typeof news)[number]) =>
  standaloneUpdates.some(
    (update) =>
      Boolean(update.sourceUrl) &&
      normalizeUrl(update.sourceUrl ?? "") === normalizeUrl(item.url) &&
      update.date.startsWith(item.date)
  );

// 本文・投稿日は news を正本にし、告知を読むための補足だけを元投稿URLで結び付ける。
const newsContext: Partial<Record<string, Pick<SiteUpdate, "summary" | "additionalSource" | "image" | "imageLayout" | "anchor">>> = {
  "https://x.com/mokoopy/status/1647522075501015041": {
    additionalSource: {
      url: "https://www.sakigake.jp/news/article/20230416AK0017/",
      label: "秋田魁新報の記事"
    }
  },
  [newYearPostUrl]: {
    image: newYearPhotos[3],
    imageLayout: "contain",
    anchor: "#new-year-2027"
  },
  "https://www.instagram.com/yoppy_777/p/Dhk11g4mayl/": { anchor: "#event-yukako-kakizome-2027-01-10" },
  "https://x.com/mokoopy/status/2136828337129750821": {
    image: winterPostPhotos["2136828337129750821"][0],
    imageLayout: "contain",
    anchor: "#gallery"
  },
  "https://x.com/mokoopy/status/2136064275471016011": { anchor: "#event-yukako-stage-2027-02-20" },
  "https://x.com/mokoopy/status/2135344490051416335": {
    image: winterPostPhotos["2135344490051416335"][0],
    imageLayout: "contain",
    anchor: "#gallery"
  },
  "https://x.com/mokoopy/status/2134621663677583682": {
    image: winterPostPhotos["2134621663677583682"][0],
    imageLayout: "contain",
    anchor: "#gallery"
  },
  "https://x.com/mokoopy/status/2132792744888463392": {
    image: winterPostPhotos["2132792744888463392"][0],
    imageLayout: "contain",
    anchor: "#gallery"
  },
  "https://x.com/mokoopy/status/2132412041894015049": { anchor: "#event-yukako-stage-2027-02-20" },
  "https://x.com/mokoopy/status/2113625367936373199": { image: goldenGlassPostPhotos["2113625367936373199"][0], imageLayout: "contain" },
  "https://x.com/mokoopy/status/2113254122300575911": { image: goldenGlassPostPhotos["2113254122300575911"][0], imageLayout: "contain" },
  "https://x.com/yukako_produce/status/2112484292324700222": {
    summary: "キャストが振付を合わせる、約35秒の稽古場の一幕。マリリン・モンローをモチーフにしたオリジナルミュージカル。公演詳細・来場／配信チケットは出演予定へ。",
    anchor: "#schedule"
  },
  "https://x.com/mokoopy/status/2110384385052840256": {
    summary: "プロデュース第二弾の顔合わせ・読み合わせを終え、キャストが輝く舞台へ。優花子さんはプロデューサーとC班マリリン役の両方に挑戦。公演の詳細と申込先は出演予定へ。",
    anchor: "#schedule",
    additionalSource: {
      url: "https://x.com/yukako_produce/status/2110347096163492272",
      label: "公演アカウントの顔合わせ報告"
    }
  },
  "https://x.com/yukako_produce/status/2110347096163492272": {
    summary: "A・B・C班のキャストが集まり、読み合わせから本格始動。公演は11月26日〜30日、Air Studio両国にて。",
    anchor: "#schedule"
  },
  "https://yukamarilyn.hp.peraichi.com/": {
    summary: "10月15日の公演HP公開と受付開始の記録。公演は11月30日、配信チケットでの視聴は12月20日に終了しました。",
    image: {
      src: "/images/yukako-golden-glass-poster-2026-10-10.jpg",
      alt: "赤い幕と金色の照明、白いドレス姿の人物を背景に、Golden & Glass、吉井優花子プロデュース、2026年11月26日〜30日の文字が入った告知フライヤー"
    },
    imageLayout: "contain",
    anchor: "#schedule",
    additionalSource: {
      url: "https://x.com/yukako_produce/status/2108875455629758737",
      label: "10月10日の情報解禁（プロデュース X）"
    }
  },
  "https://x.com/mokoopy/status/2103827646480355682": {
    summary: "9/26の募集当時の案内。本番は 2026.11.26〜11.30（東京）。10/10に『Golden & Glass』として情報解禁。11月30日に終演しました。",
    additionalSource: {
      url: "https://x.com/mokoopy/status/2099829333292675102",
      label: "出演者募集の元投稿"
    }
  },
  "https://x.com/mokoopy/status/2099829333292675102": {
    summary: "9/15時点で、タイトル・会場・開演は未発表。応募条件の詳細は当時の元投稿へ。10/10に『Golden & Glass』として情報解禁。11月30日に終演しました。",
    additionalSource: {
      url: "https://x.com/yukako_produce/status/2099831161489084736",
      label: "プロデュースアカウントの告知"
    }
  }
};

const newsUpdates: SiteUpdate[] = news
  .filter((item) => !knownUrls.has(normalizeUrl(item.url)))
  .filter((item) => !standaloneCoversNews(item))
  .map((item, index) => ({
    id: `news-${index}`,
    date: item.date,
    category: item.label,
    title: item.text,
    sourceUrl: item.url.startsWith("#") ? undefined : item.url,
    embedXPost: item.embedXPost,
    anchor: item.url.startsWith("#") ? item.url : undefined,
    ...newsContext[item.url]
  }));

// concat順（単発 → gojet → news）を保ったまま日付降順に安定ソート。
// 同日の場合は専用セクション持ちのトピックが先に来る。
export const siteUpdates: SiteUpdate[] = [
  ...standaloneUpdates,
  ...gojetUpdates,
  ...newsUpdates
].sort((a, b) => parseDate(b.date) - parseDate(a.date));

export const sourceLinkLabel = (url: string) => `${sourcePlatform(url)}で見る`;
