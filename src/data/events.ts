import type { ScheduleEvent } from "../types";

export const events: ScheduleEvent[] = [
  {
    id: "yukako-kakizome-2027-01-10",
    title: "第18回秋田県新春書初め席書大会（司会）",
    shortTitle: "書初め席書大会（司会）",
    category: "event",
    listedAt: "2026-12-31",
    // 主催者発表の大会時間。本人の司会時間とは区別する。
    startAt: "2027-01-10T10:15:00+09:00",
    endAt: "2027-01-10T13:00:00+09:00",
    dates: ["2027-01-10"],
    displayDate: "2027年1月10日（日）10:15〜13:00（大会時間）",
    venue: "秋田県立武道館",
    image: "/images/yukako-portrait.jpg",
    summary: "秋田県立武道館で開かれる新春の書初め席書大会。優花子さんが司会を務めます。大会への参加申込は2026年12月23日（水）で終了しました。",
    badges: ["司会", "秋田", "参加申込終了"],
    links: [
      { label: "大会要項（秋田魁新報社）", url: "https://www.sakigake.jp/events/info/20261129EV0001/", kind: "info" },
      { label: "司会のお知らせ（本人Instagram）", url: "https://www.instagram.com/yoppy_777/p/Dhk11g4mayl/", kind: "sns" }
    ]
  },
  {
    id: "yukako-stage-2027-02-20",
    title: "吉井優花子さん 舞台出演",
    shortTitle: "舞台出演",
    category: "stage",
    listedAt: "2026-12-22",
    // 本人の12/14・12/24の案内で確認できた日程。出演回や会場を推定しない。
    startAt: "2027-02-20",
    endAt: "2027-02-20",
    dates: ["2027-02-20"],
    displayDate: "2027年2月20日（土）",
    image: "/images/yukako-portrait.jpg",
    summary: "2月20日の舞台に向けて、優花子さんから「ラスト出演、ぜひ観に来てね✨」。公演名・会場・出演回は続報を待ちましょう。",
    badges: ["舞台", "日程のお知らせ"],
    links: [
      { label: "12/24のご案内（本人X）", url: "https://x.com/mokoopy/status/2136064275471016011", kind: "info" },
      { label: "舞台出演のお知らせ（本人X）", url: "https://x.com/mokoopy/status/2132412041894015049", kind: "info" }
    ],
    isNextFocus: true
  },
  {
    id: "yukako-golden-glass-2026-11",
    title: "ミュージカル『Golden & Glass』",
    shortTitle: "Golden & Glass",
    category: "stage",
    // 10/15の公演HP・申込先公開に合わせて、共有フィードの掲載日を更新。
    listedAt: "2026-10-15",
    // 本人が出演するC班の初回。公演全体は同日12:00のA班から。
    startAt: "2026-11-26T19:00:00+09:00",
    // 公演最終日。配信の視聴期限とは区別する。
    endAt: "2026-11-30",
    dates: ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30"],
    displayDate: "2026年11月26日（木）〜30日（月）",
    venue: "Air Studio 両国（東京・両国）",
    image: "/images/yukako-golden-glass-poster-2026-10-10.jpg",
    summary: "吉井優花子さんプロデュース第2弾。マリリン・モンロー生誕100周年を記念した再演で、優花子さんはC班のマリリン・モンロー役。眠りから目覚めたマリリンが、バーで過去の人々と向き合う物語です。脚本・演出は多賀雅人さん。C班は11/26（木）19:00、27（金）12:00、28（土）15:30、29（日）12:00、30（月）19:00の全5公演。配信チケットでの視聴は12月20日（日）23:59に終了しました。",
    badges: ["舞台", "プロデュース公演", "C班マリリン役", "#ゆかマリリン", "配信終了"],
    links: [
      { label: "公演ホームページ", url: "https://yukamarilyn.hp.peraichi.com/", kind: "info" },
      { label: "終演のご挨拶（吉井優花子 X）", url: "https://x.com/mokoopy/status/2127428111629463628", kind: "sns" },
      { label: "配信の視聴期限（プロデュース X）", url: "https://x.com/yukako_produce/status/2134289723380449373", kind: "sns" },
      { label: "情報解禁（プロデュース X）", url: "https://x.com/yukako_produce/status/2108875455629758737", kind: "sns" },
      { label: "出演案内・公演概要（吉井優花子 X）", url: "https://x.com/mokoopy/status/2108881564763635894", kind: "sns" }
    ],
    isImportant: true
  },
  {
    id: "miss-grand-japan-2026-final-mc",
    title: "MISS GRAND JAPAN & MR GAY JAPAN 2026 FINAL COMPETITION",
    shortTitle: "MGJ 2026 FINAL（MC）",
    category: "event",
    listedAt: "2026-08-09",
    startAt: "2026-08-10T16:00:00+09:00",
    // 終演時刻は公表されていない。endAt を省くと isEventPast が startAt を見るため、
    // 16:00の開演と同時に「終了した予定」へ移ってしまう。開催中も直近予定として
    // 残すために日付が変わる時刻を表示上の境界として持つ（公表された終演時刻ではない）。
    endAt: "2026-08-11T00:00:00+09:00",
    dates: ["2026-08-10"],
    displayDate: "2026年8月10日（月）16:00開演（日本時間）",
    venue: "ヒューリックホール東京（東京都千代田区有楽町2-5-1 有楽町マリオン11階）",
    image: "/images/miss-grand-japan/yukako-mgj-2026-final-mc-2026-08-10.jpg",
    summary:
      "ミス・グランド・ジャパンとミスター・ゲイ・ジャパン、2つの日本代表が決まるファイナル。吉井優花子が日本語MC、RICOが英語MCを務めました。大会の模様は @missgrandjapan のYouTubeでアーカイブ公開中。",
    badges: ["MC", "Miss Grand Japan", "配信あり", "8/10"],
    links: [
      {
        label: "開催後報告（吉井優花子 X）",
        url: "https://x.com/mokoopy/status/2091511016077377631",
        kind: "sns"
      },
      {
        label: "大会アーカイブ（MISS GRAND JAPAN 公式YouTube）",
        url: "https://www.youtube.com/live/Qa00N_YSqpg?si=ioMqEp0rBtV_lM-g",
        kind: "archive"
      },
      {
        label: "MC出演のお知らせ（吉井優花子 X）",
        url: "https://x.com/mokoopy/status/2086075435927138676",
        kind: "sns"
      },
      {
        label: "吉井優花子 X（プロフィール）",
        url: "https://x.com/mokoopy",
        kind: "sns"
      },
      {
        label: "MC発表の投稿（Miss Grand Japan Instagram）",
        url: "https://www.instagram.com/p/DbuenU5FKVg/?igsh=bjFvdjA2enZ5czA4",
        kind: "sns"
      },
      {
        label: "🎫 チケット申し込みフォーム（TICKET画像のQRコード先）",
        url: "https://forms.gle/zftxsTkwg8G7jT7G6",
        kind: "ticket"
      },
      {
        label: "会場の地図を開く（ヒューリックホール東京）",
        url: "https://www.google.com/maps/search/?api=1&query=%E3%83%92%E3%83%A5%E3%83%BC%E3%83%AA%E3%83%83%E3%82%AF%E3%83%9B%E3%83%BC%E3%83%AB%E6%9D%B1%E4%BA%AC%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%8D%83%E4%BB%A3%E7%94%B0%E5%8C%BA%E6%9C%89%E6%A5%BD%E7%94%BA2-5-1",
        kind: "map"
      },
      {
        label: "会場公式サイト（ヒューリックホール東京）",
        url: "https://hulic-theater.com/access/",
        kind: "info"
      }
    ],
    isImportant: true
  },
  {
    id: "yukajet-gojet-2026-07",
    title: "GO,JET!GO!GO! vol.1 Premium 〜 I LOVE YOU が言えなくて 〜",
    shortTitle: "#ゆかJET",
    category: "stage",
    listedAt: "2026-06-28",
    startAt: "2026-07-23T18:30:00+09:00",
    endAt: "2026-07-27T21:35:00+09:00",
    dates: [
      "2026-07-23",
      "2026-07-24",
      "2026-07-25",
      "2026-07-26",
      "2026-07-27"
    ],
    displayDate: "2026年7月23日（木）〜27日（月）",
    venue: "Air studio 両国（東京都墨田区両国2-18-7 地下1階）",
    image: "/images/yukako-gojet-poster.jpg",
    summary:
      "吉井優花子プロデュース公演 #ゆかJET 第1弾。BAR SAMASAMA を舞台に、歌って踊る幽霊 GO,JET! GIRLS が繰り広げる歌ダンス満載のコメディ。A/B/C 3班＋7/27は全班合同LIVE。吉井優花子は B班JET・C班早紀を演じ、プロデュース・脚色・楽曲・デザインも担当。全公演終了。アーカイブ配信は2026年8月10日をもって終了しました。",
    badges: ["舞台", "プロデュース公演", "全公演終了", "配信終了", "7/23〜27"],
    links: [
      {
        label: "公演特設ページ（受付終了）",
        url: "https://premiumgoyukajet.hp.peraichi.com",
        kind: "info"
      },
      {
        label: "「もっと届いてほしい」呼びかけ（吉井優花子 X）",
        url: "https://x.com/mokoopy/status/2073008837641269562",
        kind: "info"
      },
      {
        label: "会場の地図を開く",
        url: "https://www.google.com/maps/search/?api=1&query=Air%20studio%20%E4%B8%A1%E5%9B%BD%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%A2%A8%E7%94%B0%E5%8C%BA%E4%B8%A1%E5%9B%BD2-18-7",
        kind: "map"
      },
      {
        label: "ご予約開始のお知らせ（吉井優花子 X）",
        url: "https://x.com/mokoopy/status/2071929182762778985",
        kind: "info"
      },
      {
        label: "全キャスト・タイムテーブル（X投稿）",
        url: "https://x.com/yukako_produce/status/2071913699020075096",
        kind: "info"
      }
    ],
    isImportant: true
  },
  {
    id: "babyshark-live-2026-06-07",
    title: "BABY SHARK LIVE! -The Hidden Treasure- 埼玉・大宮公演",
    shortTitle: "Baby Shark 大宮",
    category: "stage",
    listedAt: "2026-07-27",
    startAt: "2026-06-07T11:00:00+09:00",
    endAt: "2026-06-07T13:30:00+09:00",
    dates: ["2026-06-07"],
    displayDate: "2026年6月7日（日）",
    venue: "大宮ソニックシティ 大ホール（埼玉県さいたま市大宮区桜木町1-7-5）",
    image: "/images/baby-shark/baby-shark-hetty.jpg",
    summary:
      "全国公演のファミリーミュージカル。①11:00／②13:30の2回公演で、2回目は終演後にお見送りあり。",
    badges: ["舞台", "全国公演", "2回公演"],
    links: [
      {
        label: "出演回のお知らせ（吉井優花子 Instagram）",
        url: "https://www.instagram.com/p/DY4au0dmbOg/",
        kind: "sns"
      },
      {
        label: "会場の地図を開く（大宮ソニックシティ）",
        url: "https://www.google.com/maps/search/?api=1&query=%E5%9F%BC%E7%8E%89%E7%9C%8C%E3%81%95%E3%81%84%E3%81%9F%E3%81%BE%E5%B8%82%E5%A4%A7%E5%AE%AE%E5%8C%BA%E6%A1%9C%E6%9C%A8%E7%94%BA1-7-5%20%E5%A4%A7%E5%AE%AE%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%E3%82%B7%E3%83%86%E3%82%A3",
        kind: "map"
      },
      {
        label: "公式サイト（BABY SHARK LIVE！）",
        url: "https://babyshark-live-japan.com/",
        kind: "info"
      }
    ]
  },
  {
    id: "babyshark-live-2026-05-30",
    title: "BABY SHARK LIVE! -The Hidden Treasure- 神奈川・海老名公演",
    shortTitle: "Baby Shark 海老名",
    category: "stage",
    listedAt: "2026-07-27",
    startAt: "2026-05-30T12:30:00+09:00",
    endAt: "2026-05-30T14:50:00+09:00",
    dates: ["2026-05-30"],
    displayDate: "2026年5月30日（土）",
    venue: "海老名市文化会館 大ホール（神奈川県海老名市めぐみ町6番1号）",
    image: "/images/baby-shark/baby-shark-hetty.jpg",
    summary:
      "全国公演のファミリーミュージカル。①12:30／②14:50の2回公演で、2回目は終演後にお見送りあり。",
    badges: ["舞台", "全国公演", "2回公演"],
    links: [
      {
        label: "出演回のお知らせ（吉井優花子 Instagram）",
        url: "https://www.instagram.com/p/DY4au0dmbOg/",
        kind: "sns"
      },
      {
        label: "会場の地図を開く（海老名市文化会館）",
        url: "https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E6%B5%B7%E8%80%81%E5%90%8D%E5%B8%82%E3%82%81%E3%81%90%E3%81%BF%E7%94%BA6%E7%95%AA1%E5%8F%B7%20%E6%B5%B7%E8%80%81%E5%90%8D%E5%B8%82%E6%96%87%E5%8C%96%E4%BC%9A%E9%A4%A8",
        kind: "map"
      },
      {
        label: "公式サイト（BABY SHARK LIVE！）",
        url: "https://babyshark-live-japan.com/",
        kind: "info"
      }
    ]
  },
  {
    id: "babyshark-live-2026-08-22",
    title: "BABY SHARK LIVE! -The Hidden Treasure- 岐阜・大垣公演",
    shortTitle: "Baby Shark 大垣",
    category: "stage",
    listedAt: "2026-07-27",
    startAt: "2026-08-22T12:30:00+09:00",
    endAt: "2026-08-22T15:35:00+09:00",
    dates: ["2026-08-22"],
    displayDate: "2026年8月22日（土）",
    venue: "大垣市スイトピアセンター 文化ホール（岐阜県大垣市室本町5-51）",
    image: "/images/baby-shark/baby-shark-hetty.jpg",
    summary:
      "ヤドカリのヘッティー、海賊のパールで出演してきた全国公演のファミリーミュージカル。①12:30／②14:30の2回公演で、2回目は終演後にお見送りあり。上演時間は約65分。",
    badges: ["舞台", "全国公演", "2回公演", "お見送り有"],
    links: [
      {
        label: "🎫 チケット・公演情報（公式）",
        url: "https://babyshark-live-japan.com/ticket/",
        kind: "ticket"
      },
      {
        label: "出演回のお知らせ（吉井優花子 Instagram）",
        url: "https://www.instagram.com/p/DY4au0dmbOg/",
        kind: "sns"
      },
      {
        label: "会場の地図を開く（大垣市スイトピアセンター）",
        url: "https://www.google.com/maps/search/?api=1&query=%E5%B2%90%E9%98%9C%E7%9C%8C%E5%A4%A7%E5%9E%A3%E5%B8%82%E5%AE%A4%E6%9C%AC%E7%94%BA5-51%20%E5%A4%A7%E5%9E%A3%E5%B8%82%E3%82%B9%E3%82%A4%E3%83%88%E3%83%94%E3%82%A2%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC",
        kind: "map"
      },
      {
        label: "公式サイト（BABY SHARK LIVE！）",
        url: "https://babyshark-live-japan.com/",
        kind: "info"
      },
      {
        label: "会場ページ（大垣市スイトピアセンター）",
        url: "https://www.og-bunka.or.jp/event/20260126141210.html",
        kind: "info"
      }
    ]
  },
  {
    id: "babyshark-live-2026-09-19",
    title: "BABY SHARK LIVE! -The Hidden Treasure- 広島・福山公演",
    shortTitle: "Baby Shark 福山",
    category: "stage",
    listedAt: "2026-08-21",
    startAt: "2026-09-19T11:30:00+09:00",
    endAt: "2026-09-19T15:05:00+09:00",
    dates: ["2026-09-19"],
    displayDate: "2026年9月19日（土）",
    venue: "ふくやま芸術文化ホール リーデンローズ（広島県福山市松浜町二丁目1番10号）",
    image: "/images/baby-shark/baby-shark-hetty-with-babyshark-2026-09-18.jpg",
    summary:
      "①11:30／②14:00の2回公演。2回目は終演後にお見送りあり。上演時間は約65分。",
    badges: ["舞台", "全国公演", "2回公演", "お見送り有"],
    links: [
      {
        label: "🎫 チケット・公演情報（公式）",
        url: "https://babyshark-live-japan.com/ticket/",
        kind: "ticket"
      },
      {
        label: "出演回のお知らせ（吉井優花子 Instagram）",
        url: "https://www.instagram.com/p/DdbEOcelBoI/",
        kind: "sns"
      },
      {
        label: "会場の地図を開く（リーデンローズ）",
        url: "https://www.google.com/maps/search/?api=1&query=%E5%BA%83%E5%B3%B6%E7%9C%8C%E7%A6%8F%E5%B1%B1%E5%B8%82%E6%9D%BE%E6%B5%9C%E7%94%BA%E4%BA%8C%E4%B8%81%E7%9B%AE1%E7%95%AA10%E5%8F%B7%20%E3%81%B5%E3%81%8F%E3%82%84%E3%81%BE%E8%8A%B8%E8%A1%93%E6%96%87%E5%8C%96%E3%83%9B%E3%83%BC%E3%83%AB%20%E3%83%AA%E3%83%BC%E3%83%87%E3%83%B3%E3%83%AD%E3%83%BC%E3%82%BA",
        kind: "map"
      },
      {
        label: "会場公式サイト（リーデンローズ）",
        url: "https://www.fukuyamabunkahall.jp/r-rose/",
        kind: "info"
      }
    ]
  },
  {
    id: "babyshark-live-2026-09-20",
    title: "BABY SHARK LIVE! -The Hidden Treasure- 福岡・久留米公演",
    shortTitle: "Baby Shark 久留米",
    category: "stage",
    listedAt: "2026-08-21",
    startAt: "2026-09-20T11:30:00+09:00",
    endAt: "2026-09-20T15:05:00+09:00",
    dates: ["2026-09-20"],
    displayDate: "2026年9月20日（日）",
    venue: "久留米シティプラザ ザ・グランドホール（福岡県久留米市六ツ門町8-1）",
    image: "/images/baby-shark/baby-shark-hetty-with-babyshark-2026-09-18.jpg",
    summary:
      "①11:30／②14:00の2回公演。2回目は終演後にお見送りあり。上演時間は約65分。",
    badges: ["舞台", "全国公演", "2回公演", "お見送り有"],
    links: [
      {
        label: "🎫 チケット・公演情報（公式）",
        url: "https://babyshark-live-japan.com/ticket/",
        kind: "ticket"
      },
      {
        label: "出演回のお知らせ（吉井優花子 Instagram）",
        url: "https://www.instagram.com/p/DdbEOcelBoI/",
        kind: "sns"
      },
      {
        label: "会場の地図を開く（久留米シティプラザ）",
        url: "https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E5%B2%A1%E7%9C%8C%E4%B9%85%E7%95%99%E7%B1%B3%E5%B8%82%E5%85%AD%E3%83%84%E9%96%80%E7%94%BA8-1%20%E4%B9%85%E7%95%99%E7%B1%B3%E3%82%B7%E3%83%86%E3%82%A3%E3%83%97%E3%83%A9%E3%82%B6",
        kind: "map"
      },
      {
        label: "会場公式サイト（久留米シティプラザ）",
        url: "https://kurumecityplaza.jp/",
        kind: "info"
      }
    ]
  },
  {
    id: "ryoma-kun-2026-04",
    title: "かわええのう、龍馬くん",
    shortTitle: "龍馬くん",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2026-04-07T18:00:00+09:00",
    endAt: "2026-04-12T18:00:00+09:00",
    displayDate: "2026年4月7日〜12日",
    venue: "A-root赤坂",
    image: "",
    summary:
      "B班で坂本龍馬役、C班でおりょう役の二役を演じ、アソシエイトプロデューサーも務めた話題作。",
    badges: ["舞台", "二役", "プロデュース関与"],
    links: []
  },
  {
    id: "littlebraver-tasogare-2025-12",
    title: "演劇ユニットリトルブレイバー Vol.30『黄昏歌のカルーセル』",
    shortTitle: "黄昏歌のカルーセル",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2025-12-17T18:00:00+09:00",
    endAt: "2025-12-21T18:00:00+09:00",
    displayDate: "2025年12月17日〜21日",
    venue: "荻窪小劇場",
    image: "",
    summary: "花チームに参加。",
    badges: ["舞台"],
    links: []
  },
  {
    id: "mgj-2025-miss-peace",
    title: "Miss Grand Japan 2025（MISS PEACE賞 受賞）",
    shortTitle: "MGJ 2025",
    category: "event",
    listedAt: "2026-06-30",
    startAt: "2025-09-01T12:00:00+09:00",
    displayDate: "2025年9月",
    venue: "MSCベリッシマ号",
    image: "/images/yukako-mgj-award.jpg",
    summary:
      "平和的活動を積極的に行ったファイナリストに贈られるMISS PEACE賞を受賞。",
    badges: ["受賞", "ミスコン"],
    links: []
  },
  {
    id: "cocoa-seirei-2025-03",
    title: "劇団ココア『魔女エステリーゼの事件簿 精霊と焔編』",
    shortTitle: "精霊と焔編",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2025-03-19T18:00:00+09:00",
    endAt: "2025-03-23T18:00:00+09:00",
    displayDate: "2025年3月19日〜23日",
    venue: "萬劇場",
    image: "",
    summary: "ヴィレッタ役で出演。",
    badges: ["舞台"],
    links: []
  },
  {
    id: "gojet-vol2-2024-11",
    title: "Air studio produce『GO,JET!GO!GO! vol.2』",
    shortTitle: "GO,JET vol.2",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2024-11-20T18:00:00+09:00",
    endAt: "2024-11-25T18:00:00+09:00",
    displayDate: "2024年11月20日〜25日",
    venue: "両国・Air studio",
    image: "",
    summary: "A班・早紀役で出演。",
    badges: ["舞台"],
    links: []
  },
  {
    id: "miss-cosmo-japan-2024",
    title: "Miss Cosmo Japan 2024（TOP5ファイナリスト）",
    shortTitle: "Miss Cosmo 2024",
    category: "event",
    listedAt: "2026-06-30",
    startAt: "2024-08-01T12:00:00+09:00",
    displayDate: "2024年8月",
    image: "",
    summary:
      "審査累計ポイントランキング1位でTOP5ファイナリストに選出、国内最終3位。",
    badges: ["受賞", "ミスコン"],
    links: []
  },
  {
    id: "gojet-paradise-live4-2024-06",
    title: "LAST DIAMOND『GO,JET!GO!GO! PARADISE LIVE 4』",
    shortTitle: "PARADISE LIVE 4",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2024-06-18T18:00:00+09:00",
    endAt: "2024-06-23T18:00:00+09:00",
    displayDate: "2024年6月18日〜23日",
    venue: "A-Garage",
    image: "",
    summary: "Aチーム・すずこ役で出演。",
    badges: ["舞台"],
    links: []
  },
  {
    id: "babyshark-live-2024",
    title: "BABY SHARK LIVE! -The Hidden Treasure- 全国公演",
    shortTitle: "Baby Shark Live",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2024-02-25T13:00:00+09:00",
    displayDate: "2024年〜",
    image: "/images/baby-shark/baby-shark-pearl.jpg",
    summary:
      "ヤドカリのヘッティー、海賊のパールとして出演してきた全国公演のファミリーミュージカル。作品は現在も公演継続中。出演記録は特集ページへ。",
    badges: ["舞台", "全国公演", "代表出演"],
    links: [
      {
        label: "公式サイト",
        url: "https://babyshark-live-japan.com/",
        kind: "info"
      }
    ]
  },
  {
    id: "cocoa-gan-2023-11",
    title: "劇団ココア 6周年記念公演『魔女エステリーゼの事件簿 贋と軀編』",
    shortTitle: "贋と軀編",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2023-11-14T18:00:00+09:00",
    endAt: "2023-11-19T18:00:00+09:00",
    displayDate: "2023年11月14日〜19日",
    venue: "萬劇場",
    image: "",
    summary: "フレヤ・スチュアート役で出演。",
    badges: ["舞台"],
    links: []
  },
  {
    id: "tvk-weather-report-2023",
    title: "テレビ神奈川『weather report』リポーター",
    shortTitle: "weather report",
    category: "tv",
    listedAt: "2026-06-30",
    startAt: "2023-04-10T00:00:00+09:00",
    endAt: "2023-09-30T00:00:00+09:00",
    displayDate: "2023年4月〜9月",
    image: "",
    summary:
      "SHOWROOMオーディションで選出され、リポーターとして出演。夏のリポーター挑戦篇にも登場。",
    badges: ["TV", "リポーター"],
    links: []
  },
  {
    id: "akuma-no-namida-2022",
    title: "舞台『悪魔の涙2022』（舞台デビュー）",
    shortTitle: "悪魔の涙2022",
    category: "stage",
    listedAt: "2026-06-30",
    startAt: "2022-12-08T18:00:00+09:00",
    endAt: "2022-12-12T18:00:00+09:00",
    displayDate: "2022年12月8日〜12日",
    venue: "平賀スクエア",
    image: "",
    summary:
      "プロジェクトアクト東京 第七回公演。カラヤン組で諏訪桃子役を演じ、俳優としてのキャリアをスタート。",
    badges: ["舞台", "デビュー作"],
    links: []
  }
];
