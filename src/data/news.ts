export type NewsItem = {
  // 投稿日・出来事の日付。最新情報の時系列はこちらを使う。
  date: string;
  label: string;
  text: string;
  url: string;
  // サイトに載せた日。過去投稿を後から追加するときだけ入れる。
  // Footer の「掲載情報更新」は listedAt ?? date の新しい方を見る。省略時は date。
  listedAt?: string;
  // 同じ投稿の専用カードがある場合、そのidをportal feedの重複判定に使う。
  siteUpdateId?: string;
  // 元投稿の写真・動画をX公式ウィジェットで表示する。メディアファイルは取得しない。
  embedXPost?: boolean;
};

export const news: NewsItem[] = [
  {
    date: "2027.1.2",
    label: "Instagram",
    text: "優花子さんから新年のご挨拶🎍 今年もかまぼこを飾り切りに。花形のクッキーは、次こそ好みのさくほろ食感に🍪",
    url: "https://www.instagram.com/yoppy_777/p/DhqEw5cmVsZ/",
    listedAt: "2027.1.2"
  },
  {
    date: "2026.12.31",
    label: "Instagram",
    text: "一年の終わりに、優花子さんからありがとうのご挨拶。ヘアドネーションのために伸ばしていた髪を33cmカット✂️",
    url: "https://www.instagram.com/yoppy_777/p/DhneuqhGXic/",
    listedAt: "2027.1.1"
  },
  {
    date: "2026.12.30",
    label: "Instagram",
    text: "1月10日（日）、秋田県新春書初め席書大会で優花子さんが司会を務めます。会場は秋田県立武道館です。",
    url: "https://www.instagram.com/yoppy_777/p/Dhk11g4mayl/",
    listedAt: "2026.12.31",
    siteUpdateId: "yukako-kakizome-2027-01-10"
  },
  {
    date: "2026.12.30",
    label: "X",
    text: "年末の西武秋田店へ。優花子さんが宣伝モデルを務めたコスメティック＆ビューティーフェスティバルを、当時の写真と動画で振り返りました💄",
    url: "https://x.com/mokoopy/status/2138259537098641425",
    listedAt: "2026.12.31"
  },
  {
    date: "2026.12.29",
    label: "X",
    text: "夢の中では『Golden & Glass』C班にもう1公演。優花子さんが年の瀬に思い出した #ゆかマリリン 🌹",
    url: "https://x.com/mokoopy/status/2137915417008197836",
    listedAt: "2026.12.31",
    embedXPost: true
  },
  {
    date: "2026.12.26",
    label: "X",
    text: "「ただいま〜🌼」優花子さんが帰ってきた秋田には、ふわふわの雪が積もっていました❄️",
    url: "https://x.com/mokoopy/status/2136828337129750821",
    listedAt: "2026.12.27",
    embedXPost: true
  },
  {
    date: "2026.12.25",
    label: "X",
    text: "赤い衣装でメリークリスマス🎄 優花子さんがSHOWROOMで過ごしたひととき。届いたプレゼントは年末年始の配信で開けるそうです🎁",
    url: "https://x.com/mokoopy/status/2136437376369176910",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.12.24",
    label: "X",
    text: "クリスマスイブは21時までSHOWROOMで🎄 優花子さんから、来年2月20日（土）の舞台へのお誘いも。",
    url: "https://x.com/mokoopy/status/2136064275471016011",
    listedAt: "2026.12.27",
    siteUpdateId: "yukako-stage-2027-02-20",
    embedXPost: true
  },
  {
    date: "2026.12.22",
    label: "X",
    text: "「雪国出身チート」が効かないほど寒い日も。ファンから贈られた白いコートにすっぽり、クリスマスツリーの前で一枚🎄",
    url: "https://x.com/mokoopy/status/2135344490051416335",
    listedAt: "2026.12.27",
    embedXPost: true
  },
  {
    date: "2026.12.20",
    label: "X",
    text: "『Golden & Glass』の配信は12月20日で終了。優花子さんと共演者のオフショットを添えて、感想は #ゆかマリリン へ🌹",
    url: "https://x.com/mokoopy/status/2134621663677583682",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.19",
    label: "X",
    text: "配信最後の週末は、12月20日23:59まで何度でも。公演アカウントに写真20枚がずらり。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2134289723380449373",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.15",
    label: "X",
    text: "髪を切ってから初めての普段メイクで、モーニングへ。ショートヘアの優花子さんと朝のひと皿🍽️",
    url: "https://x.com/mokoopy/status/2132792744888463392",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.14",
    label: "X",
    text: "SHOWROOMから次の舞台のお知らせ。「次回の舞台出演は2/20🦈🎶」　2027年2月20日（土）、まずは日付をカレンダーに。",
    url: "https://x.com/mokoopy/status/2132412041894015049",
    listedAt: "2026.12.22",
    siteUpdateId: "yukako-stage-2027-02-20",
    embedXPost: true
  },
  {
    date: "2026.12.13",
    label: "X",
    text: "#ゆかマリリン 12月13日正午までの入金分は、発送・メール送付ともに完了。不足や不具合の連絡先は公演HPの制作部へ。",
    url: "https://x.com/yukako_produce/status/2132037791509066041",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.12",
    label: "X",
    text: "観劇の記念に、歌詞付きの上演脚本と、フライヤーカード＆公演ステッカー。最後の物販は12月13日で受付終了。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2131751883924730088",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.9",
    label: "X",
    text: "優花子さんのおすすめは、公演アカウントの映像。『Golden & Glass』の舞台をもう一度、引用元の動画で🎶",
    url: "https://x.com/mokoopy/status/2130316591544033357",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.8",
    label: "X",
    text: "ミュージカル『Golden & Glass』の映像を公演アカウントから。配信チケットと全12曲の歌唱映像は12月8日で販売終了。",
    url: "https://x.com/yukako_produce/status/2130306650225668368",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.7",
    label: "X",
    text: "マリリンとして舞台に立った2時間超。優花子さんが振り返る主演の日々と、共演者とのオフショット。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2129931684779003994",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.7",
    label: "Instagram",
    text: "MGJ NEXTの物語動画「大切な友達とさよならした理由。」に優花子さんが出演。TaTaさんの実体験をもとにした一編です。",
    url: "https://www.instagram.com/reel/DgpKlzfMVqu/",
    listedAt: "2026.12.22"
  },
  {
    date: "2026.12.6",
    label: "X",
    text: "『Golden & Glass』C班のマリリンは優花子さん。共演者と役名を一緒に追える人物紹介も🌹",
    url: "https://x.com/mokoopy/status/2129581224771653884",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.6",
    label: "X",
    text: "劇場で観た方にも、来られなかった方にも。優花子さんから『Golden & Glass』の配信期間延長のお知らせ。",
    url: "https://x.com/mokoopy/status/2129571213194535200",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.6",
    label: "X",
    text: "#ゆかマリリン 配信の視聴期限は12月20日23:59までに延長。購入済みの歌唱映像は視聴期限なし。公演アカウントの写真はC・B・A班の順に。",
    url: "https://x.com/yukako_produce/status/2129229550920057234",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.5",
    label: "X",
    text: "C班マリリンへ届いたエールカード、応援チェキ、メッセージ動画のご注文。優花子さんから応援してくれたみなさんへ、ありがとうの一枚🌹",
    url: "https://x.com/mokoopy/status/2129182894044422312",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.4",
    label: "X",
    text: "CM枠やエールカードでキャストとスタッフを支えたみなさんへ。公演アカウントから感謝を込めて。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2128845529518129512",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.3",
    label: "X",
    text: "花束を抱えたマリリンと、キャストの集合写真。配信では3班の演じ方を見比べる楽しみも🌹",
    url: "https://x.com/mokoopy/status/2128498926416466288",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.2",
    label: "X",
    text: "マリリン役が5人そろってパチリ📸 『Golden & Glass』は翌12月3日から配信へ。",
    url: "https://x.com/mokoopy/status/2128137956309557383",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.1",
    label: "X",
    text: "優花子さんのプロデュース第2弾が終演。C班のマリリンを演じ切った夜に、仲間と過ごした舞台を振り返って。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2127428111629463628",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.12.1",
    label: "X",
    text: "『Golden & Glass』を観に来てくれた方、応援してくれた方、関係者のみなさんへ。終演直後の優花子さんからお礼の言葉。",
    url: "https://x.com/mokoopy/status/2127428032663290306",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.30",
    label: "X",
    text: "「自分の人生は自分で選び取る。」ミュージカル『Golden & Glass』が両国で千穐楽を迎えました🌹",
    url: "https://x.com/yukako_produce/status/2127414734966468850",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.30",
    label: "Instagram",
    text: "優花子さん出演のMGJ NEXTの物語動画。「もう嘘はつけない。僕が同窓会に不参加を押した理由…」をTaTaさんのリールで。",
    url: "https://www.instagram.com/reel/DgXJFVsM2sa/",
    listedAt: "2026.12.22"
  },
  {
    date: "2026.11.30",
    label: "X",
    text: "いよいよ千穐楽。両国で12時にA班、15時30分にB班、19時に優花子さんのC班が最後の幕を開ける一日。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2127224484063314181",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.30",
    label: "X",
    text: "同じ脚本から生まれた、まるで違う3つの舞台。優花子さんのXに、A・B・C班それぞれの舞台写真が並びます。",
    url: "https://x.com/mokoopy/status/2127088041177272814",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.30",
    label: "X",
    text: "4日目を終えて、残すは千穐楽。優花子さんから、マリリン役の仲間たちとC班への思い。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2127077562824462782",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.30",
    label: "X",
    text: "『Golden & Glass』4日目の舞台から。公演アカウントには千穐楽を前にしたキャストの写真も。",
    url: "https://x.com/yukako_produce/status/2127073162332721217",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.29",
    label: "X",
    text: "ナターシャとマリリンの場面を稽古していた頃の一枚。何度も練ったシーンが本番の舞台へ。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2126749274117709833",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.29",
    label: "Instagram",
    text: "『Golden & Glass』C班のティザー映像。優花子さんいわく、キラキラのドレスはC班だけ✨",
    url: "https://www.instagram.com/reel/DgS3j8_y0Rh/",
    listedAt: "2026.12.22"
  },
  {
    date: "2026.11.29",
    label: "X",
    text: "3日目のC班、優花子さんの予約で劇場に来てくれたのは15人。次は日曜のお昼、12時の回へ。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2126739553360994397",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.29",
    label: "X",
    text: "C班のナターシャとマリリン。芝居ではぶつかり合い、舞台に立つ二人は支え合って。冬ちゃんとのツーショット🌹",
    url: "https://x.com/mokoopy/status/2126729963730809169",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.29",
    label: "X",
    text: "『Golden & Glass』3日目を終えて、3班のティザー映像が公開に。公演アカウントからYouTubeへ🎬",
    url: "https://x.com/yukako_produce/status/2126710902355640796",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.28",
    label: "X",
    text: "3日目のC班は15時30分開演。優花子さんの手には応援のエールカードがずらり。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2126491937113067641",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.28",
    label: "X",
    text: "あと3回。『Golden & Glass』2日目を終えた優花子さんから、C班のみんなとの写真と、照明の灯る舞台の一枚。",
    url: "https://x.com/mokoopy/status/2126366275832307790",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.28",
    label: "X",
    text: "2日目は芝居に歌にダンスに、客席からの感想も。公演アカウントの写真で振り返る『Golden & Glass』。",
    url: "https://x.com/yukako_produce/status/2126334612377149745",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.27",
    label: "X",
    text: "初日を終えた優花子さんのひと言。「残り4公演、全員が輝き続けますように💫」　C班の集合写真も。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2125970737731432807",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.26",
    label: "X",
    text: "『Golden & Glass』3班そろって初日を終えました。2日目のトップバッターは優花子さんのC班、12時開演。",
    url: "https://x.com/yukako_produce/status/2125966060407165422",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.26",
    label: "Instagram",
    text: "『Golden & Glass』初日のInstagram。プロデューサーとして、そしてC班の主演・マリリン役として、両国の舞台へ。",
    url: "https://www.instagram.com/p/DgMpxwlkkyL/",
    listedAt: "2026.12.22"
  },
  {
    date: "2026.11.26",
    label: "X",
    text: "#ゆかマリリン 初日はA班12時、B班15時30分、C班19時。公演アカウントに劇場での観劇案内も。",
    url: "https://x.com/yukako_produce/status/2125751003974963436",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.26",
    label: "X",
    text: "初日を迎える『Golden & Glass』。劇場で支えてくださったエアスタのみなさんへ、優花子さんから感謝を込めて。",
    url: "https://x.com/mokoopy/status/2125677443512197336",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.26",
    label: "X",
    text: "『Golden & Glass』初日の朝。19時開演のC班に、優花子さんがマリリン役で登場🌹",
    url: "https://x.com/mokoopy/status/2125667641377583221",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.24",
    label: "X",
    text: "いよいよ小屋入り。2時間のミュージカル『Golden & Glass』、マリリンの写真にC班の開演時間を添えて。",
    url: "https://x.com/mokoopy/status/2125228925576183827",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.24",
    label: "X",
    text: "初日まであと2日。キャストも演出も違う3つの班が、同じ『Golden & Glass』に挑みます。",
    url: "https://x.com/mokoopy/status/2124888526089330884",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.23",
    label: "Instagram",
    text: "MGJ NEXTの物語動画に優花子さんが出演🎬 TaTaさんの実体験をもとにしたお話です。TaTaさん、ガキさんと共演、出演協力はカイさん。#LGBTQ",
    url: "https://www.instagram.com/reel/DgFHclas0ca/",
    listedAt: "2026.11.23"
  },
  {
    date: "2026.11.22",
    label: "X",
    text: "C班のマリリン、ビジュアル解禁🌹 白いドレスに金髪のカール。初日まであと4日の優花子さん。",
    url: "https://x.com/mokoopy/status/2124506223123083561",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.19",
    label: "X",
    text: "歌練習タイム🎶 C班稽古と本番期間は絶対に寝不足しない宣言。私のマリリンは“超絶元気な状態”でやらなきゃ。冬ちゃんとの稽古場ショットも。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2123107414807662882",
    listedAt: "2026.11.19",
    embedXPost: true
  },
  {
    date: "2026.11.18",
    label: "Instagram",
    text: "『Golden & Glass』初日まであと8日。優花子さんのInstagramに、マリリン・モンローを描くミュージカルの公演案内。",
    url: "https://www.instagram.com/p/Df4tP2uGQYj/",
    listedAt: "2026.12.22"
  },
  {
    date: "2026.11.18",
    label: "X",
    text: "初日まであと8日😳 髪を33cm切りました✂️ 医療用ヘアドネーションのために伸ばしていた髪。ご予約目標あと38名❗️ プロデューサーも主演も奮闘中。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2123032511924367605",
    listedAt: "2026.11.19",
    embedXPost: true
  },
  {
    date: "2026.11.18",
    label: "X",
    text: "初日まであと10日😳 髪を33cm切りました✂️ 医療用ヘアドネーションのために伸ばしていた髪。新しい私のお芝居、楽しみにしててね☺️ ご予約目標あと38名❗️ 公演HPも公開中。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2123021873558827514",
    listedAt: "2026.11.19",
    embedXPost: true
  },
  {
    date: "2026.11.18",
    label: "X",
    text: "#ゆかマリリン 初日を前に、公演アカウントから応援コンテンツの案内。一部の受付は11月19日で締め切りに。",
    url: "https://x.com/yukako_produce/status/2123014733150458070",
    listedAt: "2026.12.22",
    embedXPost: true
  },
  {
    date: "2026.11.14",
    label: "X",
    text: "はるかちゃんへ感謝😭💞 信頼してくれる仲間がいるから頑張れます。B班ノーマの繊細さが光る表現も、とても楽しみです。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2121560693145247887",
    listedAt: "2026.11.19"
  },
  {
    date: "2026.11.13",
    label: "X",
    text: "初日まであと13日🥹 制作対応が続き心労でいっぱいになり、今日の午前は休ませてもらいました。今年ラスト舞台、観に来てください。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2121236246303506818",
    listedAt: "2026.11.19",
    embedXPost: true
  },
  {
    date: "2026.11.11",
    label: "X",
    text: "初日まであと15日⁉️ 毎稽古でしっかり積み上げています✨ 良いものになるのは見えています。配信チケットもあります。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2120527343274090913",
    listedAt: "2026.11.19",
    embedXPost: true
  },
  {
    date: "2026.11.11",
    label: "X",
    text: "プロデュースアカウントより——初日まで、あと15日❗️ 12曲の歌ダンス確認稽古を挟み、芝居稽古の真っ只中。全員で作品を深掘りしています。11/26〜30はぜひ両国へ🌹 #ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2120501435200831864",
    listedAt: "2026.11.19",
    embedXPost: true
  },
  {
    date: "2026.11.8",
    label: "X",
    text: "『Golden & Glass』稽古——マリリン像が濃くなってきた🌹 当時の観劇チケットの案内も。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2119418679708590485",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.11.7",
    label: "X",
    text: "C班マリリン役、稽古は次の課題までしっかり進行中🔥 台詞も歌も入れて。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2118850431283868057",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.11.7",
    label: "Instagram",
    text: "西武秋田店とのコラボ第3弾は、M・A・Cのリップ。優花子さんが試した色と、重ね塗りで変わる仕上がりをリールで。",
    url: "https://www.instagram.com/reel/DfbwFUxvTvu/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.11.6",
    label: "Instagram",
    text: "西武秋田店とのコラボ第2弾。優花子さんのイチオシは、金香木と白い花々が香るコスメデコルテの「AQ オードパルファン」。",
    url: "https://www.instagram.com/reel/DfZJskpJHOq/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.11.5",
    label: "X",
    text: "マリリン・モンローがモチーフのオリジナルミュージカル『Golden & Glass』🎶 11/26〜30・配信あり。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2118276885256019999",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.11.4",
    label: "Instagram",
    text: "西武秋田店とのコラボ第1弾は、秋田初登場の「サベ マソン」。優花子さんがパリ生まれのフレグランスを紹介。",
    url: "https://www.instagram.com/reel/DfUCJyqptAk/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.11.3",
    label: "X",
    text: "芝居稽古スタート🔥 マリリン役として突き詰める。11/26〜11/30、Air Studio両国。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2117607799660364205",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.11.3",
    label: "Instagram",
    text: "西武秋田店と優花子さんが初コラボ💐 コスメティック＆ビューティーフェスティバルで選んだイチオシのアイテムは？",
    url: "https://www.instagram.com/p/DfQ8yGwCXlV/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.11.2",
    label: "X",
    text: "プロデュースアカウントより——芝居稽古が始まりました✨ 公演HP・応援コンテンツは元投稿へ。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2117248959324578297",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.11.2",
    label: "X",
    text: "ハロウィン配信👻 5年目はキラキラうさちゃん。歌って盛り上がった一夜。#秋田の優花子",
    url: "https://x.com/mokoopy/status/2116926474284564895",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.10.31",
    label: "X",
    text: "10/31 21:30〜ハロウィン配信の案内（終了済み）。あわせて『Golden & Glass』も。",
    url: "https://x.com/mokoopy/status/2116228320031559998",
    listedAt: "2026.11.10"
  },
  {
    date: "2026.10.29",
    label: "X",
    text: "『Golden & Glass』登場人物紹介スレッド①〜⑩——マリリンから始まるキャスト案内。詳細は元投稿へ。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2115776663099466163",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.10.27",
    label: "X",
    text: "エールカードと歌唱動画など、応援コンテンツの案内🌹 #ゆかマリリン",
    url: "https://x.com/mokoopy/status/2115065668471255285",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.10.26",
    label: "X",
    text: "撮影のため秋田へ👹 11月舞台のセリフも覚える。",
    url: "https://x.com/mokoopy/status/2114703503935561817",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  {
    date: "2026.10.26",
    label: "X",
    text: "マリリンの台詞覚え中❤️‍🔥 流れをまとめて、録音合わせで練習中。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2114374310303555744",
    listedAt: "2026.11.10",
    embedXPost: true
  },
  // 本人Xを直接照合済み。稽古3日目の動画は引用先、オフショットはこの投稿の添付。
  {
    date: "2026.10.23",
    label: "X",
    text: "『Golden & Glass』稽古3日目の動画とオフショット🌹 応援コンテンツの案内も、優花子さんの元投稿へ。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2113625367936373199",
    listedAt: "2026.10.24",
    embedXPost: true
  },
  {
    date: "2026.10.23",
    label: "X",
    text: "『Golden & Glass』新曲を含む全12曲🎶 キャストの歌とダンスを劇場・配信で。当時は応援コンテンツの歌唱映像を販売中（期限なし･寄り撮影）。添付映像は元投稿へ。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2113599620542824827",
    listedAt: "2026.10.24",
    embedXPost: true
  },
  // 本人Xの本文・添付画像リンク4点を直接照合済み。写真の細かな内容は説明に補わない。
  {
    date: "2026.10.22",
    label: "X",
    text: "『Golden & Glass』11/26〜30、Air Studio 両国へ🌹 3班それぞれの演出を劇場・配信で。公演紹介と添付画像は本人Xへ。#ゆかマリリン",
    url: "https://x.com/mokoopy/status/2113254122300575911",
    listedAt: "2026.10.24",
    embedXPost: true
  },
  {
    date: "2026.10.21",
    label: "X",
    text: "『Golden & Glass』全役そろって歌・ダンス稽古へ🌹 新しいキャラクターや楽曲も加わり、11月26日〜30日の本番へ。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2112872554956468306"
  },

  {
    date: "2026.10.20",
    label: "X",
    text: "『Golden & Glass』歌・ダンス稽古の動画が公開中✨ 11月26日〜30日の本番へ。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2112484292324700222",
    listedAt: "2026.10.21"
  },
  {
    date: "2026.10.15",
    label: "公演HP",
    text: "『Golden & Glass』🌹 作品の世界観・キャスト情報は公演HPへ。10月15日に来場・配信チケット、応援コンテンツの受付がスタート（受付終了）。#ゆかマリリン",
    url: "https://yukamarilyn.hp.peraichi.com/",
    listedAt: "2026.10.15",
    siteUpdateId: "yukako-golden-glass-2026-11"
  },
  {
    date: "2026.10.14",
    label: "X",
    text: "#ゆかマリリン🌹 顔合わせ・読み合わせへ。優花子さんはプロデューサーとして作品を支えながら、C班マリリン役にも挑戦！",
    url: "https://x.com/mokoopy/status/2110384385052840256",
    listedAt: "2026.10.16"
  },
  {
    date: "2026.10.14",
    label: "X",
    text: "『Golden & Glass』本格始動✨ 顔合わせ・読み合わせを実施。A・B・C班、それぞれの色が見えてきた一日。#ゆかマリリン",
    url: "https://x.com/yukako_produce/status/2110347096163492272",
    listedAt: "2026.10.16"
  },
  {
    date: "2026.10.1",
    label: "X",
    text: "「10月もよろしくね☺️🍁」——#ポートレート #秋田県。海辺で両手を髪に添えた一枚。",
    url: "https://x.com/mokoopy/status/2105673651819598269",
    listedAt: "2026.10.4"
  },
  {
    date: "2026.9.26",
    label: "X",
    text: "9/26時点の募集記録。11月末プロデュース公演の女性ダンサーを引き続き募集。詳細は引用元の出演者募集へ。",
    url: "https://x.com/mokoopy/status/2103827646480355682"
  },
  {
    date: "2026.9.25",
    label: "X",
    text: "「今年の夏も楽しかった✨」——#ポートレート #秋田県。海辺で振り返る一枚。",
    url: "https://x.com/mokoopy/status/2103488688424644773",
    listedAt: "2026.9.26"
  },
  {
    date: "2026.9.23",
    label: "Instagram",
    text: "温泉や銭湯で、性別による入浴の区分をどう考える？ MGJ NEXTのリールに、TaTaさんと優花子さんが出演。",
    url: "https://www.instagram.com/reel/DdoC9_hSB-j/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.9.22",
    label: "X",
    text: "「全然思うままにできてない🥹」——#ゆかJET の投稿について、想いは大きいけれど、丁寧に進めるには時間がかかると綴る。",
    url: "https://x.com/mokoopy/status/2102347563152322664"
  },
  {
    date: "2026.9.21",
    label: "Instagram",
    text:
      "「次回出演は来年♪みんな来てね😊」——直近では11月末のプロデュース舞台。「頑張るぞ〜✨（凄い作品レベルです）」",
    url: "https://www.instagram.com/yoppy_777",
    siteUpdateId: "theater-next-year-story-2026-09-21"
  },
  {
    date: "2026.9.18",
    label: "Instagram",
    text:
      "MGJ NEXTでSPEED『Body & Soul』。TaTaさん・優花子さん・MEIKOさんの3人。「何歳でも人生楽しもう」",
    url: "https://www.instagram.com/reel/DdbLANUy4Aj/"
  },
  {
    date: "2026.9.18",
    label: "Instagram",
    text:
      "「8月は大垣でみんなに会えてとっても嬉しかったよ」——次は福山9/19、久留米9/20。🐚ヘッティー＆パール",
    url: "https://www.instagram.com/p/DdbEOcelBoI/"
  },
  {
    date: "2026.9.15",
    label: "X",
    text:
      "9/15時点の出演者募集。本番は 2026.11.26〜11.30（東京）。女性キャスト／男性キャスト／女性ダンサー。",
    url: "https://x.com/mokoopy/status/2099829333292675102",
    listedAt: "2026.9.16"
  },
  {
    date: "2026.9.11",
    label: "X",
    text:
      "MISS GRAND JAPAN 2025日本大会から1年。思いやりの心を評価された「MISS PEACE」と、その経験や仲間との出会いが今の活力になっていることを振り返っています。",
    url: "https://x.com/mokoopy/status/2098071506643480765"
  },
  {
    date: "2026.9.11",
    label: "Instagram",
    text: "ミス・グランド・ジャパン2025の戴冠から1年。王冠の引き継ぎを振り返るリールに、優花子さんからの言葉も。",
    url: "https://www.instagram.com/reel/DdHHrRnBSg8/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.9.10",
    label: "X",
    text:
      "9/10時点の記録。11月の舞台の案が進んでいる。歌えて真摯に取り組む役者さんを探している。#ゆかJET の投稿もこれから。タイトル・会場・開演は未発表。",
    url: "https://x.com/mokoopy/status/2097938152237506926",
    listedAt: "2026.9.11"
  },
  {
    date: "2026.9.5",
    label: "Instagram",
    text: "「秋田・大曲で秋田犬になりました」——#大曲の花火 ツアー。しんちゃんともツーショット。",
    url: "https://www.instagram.com/p/Dc6OokunNfi/"
  },
  {
    date: "2026.9.3",
    label: "Instagram",
    text: "「自然が気持ち良い」——#大曲の花火 ツアー初日。角館の武家屋敷を人力車で。",
    url: "https://www.instagram.com/p/Dc0xhC_lG95/"
  },
  {
    date: "2026.9.2",
    label: "X",
    text: "「あきたいぬ🐕🐾 / しんちゃんと📸」——秋田犬の被り物で、しんちゃん像と。",
    url: "https://x.com/mokoopy/status/2095128310351385016"
  },
  {
    date: "2026.9.1",
    label: "X",
    text: "9/1時点の記録。「こりゃ難しいなと思ってる(色々な理由で)」——次のプロデュース舞台。当時はタイトル・会場・日程は未発表。",
    url: "https://x.com/mokoopy/status/2094455042506178857"
  },
  {
    date: "2026.8.29",
    label: "X",
    text: "「しったげめんけべ？✨」——#大曲の花火。こまちめげないTシャツを指さして。",
    url: "https://x.com/mokoopy/status/2093618569678574046"
  },
  {
    date: "2026.8.24",
    label: "Instagram",
    text:
      "秋田で「あいぱく® AKITA 2026」へ。生黒ごま・蜜芋・メロン・生チョコのソフト4種。西武秋田店で8/26まで。#PR",
    url: "https://www.instagram.com/reel/DccnlfshIly/",
    listedAt: "2026.8.25"
  },
  {
    date: "2026.8.24",
    label: "X",
    text:
      "#ゆかJET オリジナル楽曲②。メグの『認めたくないのに』。歌うこと自体がvol.1史上初。JETへの想いとあかねへの想いが交錯する曲。",
    url: "https://x.com/yukako_produce/status/2091831946922045674"
  },
  {
    date: "2026.8.23",
    label: "X",
    text:
      "「無事に開催することができました☺️」——MISS GRAND JAPAN 2026 / MR GAY JAPAN 2026 FINAL。MCを務めた吉井優花子さんが感謝を伝え、公式YouTubeの大会アーカイブを案内。",
    url: "https://x.com/mokoopy/status/2091511016077377631"
  },
  {
    date: "2026.8.21",
    label: "Instagram",
    text:
      "「明日は岐阜❤️ 来月は広島と福岡✨」——BABY SHARK LIVE! の大垣・福山・久留米出演をストーリーズでお知らせ。",
    url: "https://www.instagram.com/yoppy_777"
  },
  {
    date: "2026.8.19",
    label: "X",
    text: "海辺の一枚。白Tにイエローのキャミワンピで。前日の大森山動物園の投稿を引用して。",
    url: "https://x.com/mokoopy/status/2090064677728661996",
    listedAt: "2026.10.18"
  },
  {
    date: "2026.8.19",
    label: "X",
    text:
      "#ゆかJET オリジナル楽曲①。美里の『未来は薔薇色』と、対になる『未来は灰色』の歌詞カードを公開。新演出と須田JETから受け継いだ演出も。",
    url: "https://x.com/yukako_produce/status/2090048586331676998"
  },
  {
    date: "2026.8.18",
    label: "X",
    text: "「秋田と言ったらここも〜☺️✨」#大森山動物園 🦘 推しはカワウソ、プレーリードッグ、ペンギン、カンガルー、トラ……キリがない。",
    url: "https://x.com/mokoopy/status/2089676553542312218",
    listedAt: "2026.10.18"
  },
  {
    date: "2026.8.17",
    label: "X",
    text: "秋田帰省で、あの『いぶりがっこポップコーン』を再び。取り上げてくれた記事はリプ欄へ。",
    url: "https://x.com/mokoopy/status/2089283468576608643",
    listedAt: "2026.8.18"
  },
  {
    // 掲載日。公演日（8/10）ではなく、サイトに載せた日を入れる。
    date: "2026.8.9",
    label: "X",
    text: "「今年の日本大会も盛り上げていくぞ🔥」——8/10（月）16:00、MISS GRAND JAPAN & MR GAY JAPAN 2026 FINAL。吉井優花子さんが日本語MCとしてヒューリックホール東京のステージへ。",
    url: "https://x.com/mokoopy/status/2086075435927138676"
  },
  {
    date: "2026.8.9",
    label: "Instagram",
    text: "「888の日」にちなんだ、優花子さんの大笑いリール😆 船旅の思い出と、これからも周りの人と一緒に笑っていたいという思いを添えて。",
    url: "https://www.instagram.com/reel/DbyLRaQBpjG/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.8.4",
    label: "X",
    text: "基本は通知オフなのに、なぜかsetlogだけオンのまま。B班メンバーの私生活が視野に入る生活になってる——人生の課題は睡眠。",
    url: "https://x.com/mokoopy/status/2084474587052691763",
    listedAt: "2026.8.14"
  },
  {
    date: "2026.7.13",
    label: "X",
    text: "「ワイワイC班😆 最後の早紀、楽しんで演じます✨」——CM枠は7/16（木）23:59まで。",
    url: "https://x.com/mokoopy/status/2076682572550267389"
  },
  {
    date: "2026.7.13",
    label: "X",
    text: "#ゆかJET C班キャスト紹介。「とってもパワフルです😆💛」——オシャレで大笑いできる新しいGO,JET!を模索中。",
    url: "https://x.com/yukako_produce/status/2076673958691410143"
  },
  {
    date: "2026.7.13",
    label: "X",
    text: "#ゆかJET A班キャスト紹介へ「混ざりたい🥺笑」。共演しない班にも、プロデューサーとして大切に想うエールを。",
    url: "https://x.com/mokoopy/status/2076341467841445980"
  },
  {
    date: "2026.7.12",
    label: "X",
    text: "#ゆかJET B班キャスト紹介。「毎日撮って編集しております🥺」——大笑いの稽古場と、最後まで決まるオチも。",
    url: "https://x.com/mokoopy/status/2076121780398563659"
  },
  {
    date: "2026.7.11",
    label: "Instagram",
    text: "豪華客船 MSC Bellissimaで過ごした6泊7日の船旅。母の日のプレゼントとして贈った、特別なクルーズのリール動画が公開されました。",
    url: "https://www.instagram.com/reel/DaoGHTuSj2U/?igsh=NTFvYzVjdXQ2OHJy"
  },
  {
    date: "2026.7.6",
    label: "X",
    text: "#ゆかJET 今日も歌ダンス稽古。メグに続き、美里もプロデューサーオリジナル楽曲に。三班のJET×あかねの雰囲気の違いもお楽しみに。",
    url: "https://x.com/yukako_produce/status/2074136760825885049"
  },
  {
    date: "2026.7.5",
    label: "X",
    text: "#ゆかJET 稽古場より。キャストが稽古を楽しんでくれているのが何より嬉しい——ちゃんと休みつつ、本番へ。",
    url: "https://x.com/mokoopy/status/2073778000177594434"
  },
  {
    date: "2026.7.5",
    label: "X",
    text: "#ゆかJET メグが歌うオリジナル楽曲は優花子さんの作。稽古で初めてのお披露目。",
    url: "https://x.com/mokoopy/status/2073772074964054080"
  },
  {
    date: "2026.7.5",
    label: "X",
    text: "#ゆかJET 歌ダンス稽古の動画が公開中。LIVEコーナーでの楽曲披露の予告も。",
    url: "https://x.com/yukako_produce/status/2073768826303631470"
  },
  {
    date: "2026.7.3",
    label: "X",
    text: "「もっと届いてほしい」——#ゆかJET 来場・配信チケット予約受付中。リポストも応援に。",
    url: "https://x.com/mokoopy/status/2073008837641269562"
  },
  {
    date: "2026.7.4",
    label: "X",
    text: "#ゆかJET 稽古スタート！まずは三班合同の歌ダンスシーンから。",
    url: "https://x.com/mokoopy/status/2073389892433027178"
  },
  {
    date: "2026.7.1",
    label: "X",
    text: "「7月の舞台、チェックしてくれたかな？最高のプロデュース作品にするから絶対観に来てね！」#ゆかJET ホームページも公開🌼",
    url: "https://x.com/mokoopy/status/2072459071773708413"
  },
  {
    date: "2026.6.30",
    label: "チケット",
    text: "【予約受付開始】#ゆかJET『GO,JET!GO!GO! vol.1 Premium』ご予約はこちら🎫",
    url: "https://premiumgoyukajet.hp.peraichi.com"
  },
  {
    date: "2026.6.30",
    label: "お知らせ",
    text: "吉井優花子さんの応援スケジュールサイトを公開しました",
    url: "https://yukako-schedule-2026.vercel.app/"
  },
  {
    date: "2026.6",
    label: "X",
    text: "#ゆかJET 全キャスト確定＆当日物販情報が発表されました",
    url: "https://x.com/yukako_produce/status/2070830869070377393"
  },
  {
    date: "2026.6",
    label: "X",
    text: "#ゆかJET 舞台情報が解禁されました（7/23〜27 Air studio 両国）",
    url: "https://x.com/yukako_produce/status/2070122985265197380"
  },
  {
    date: "2026.5.18",
    label: "Instagram",
    text: "ミス・グランド・ジャパンのシリーズ企画リール。テラスでの #floatmyboat チャレンジは #misstake #チャレンジ失敗😂",
    url: "https://www.instagram.com/reel/DYe2xLHhrwp/"
  },
  {
    date: "2026.5.18",
    label: "Instagram",
    text: "『かわええのう、龍馬くん』の振り返り。大量の龍馬のセリフから好きな3選、B班の龍馬とC班のおりょう、そして初のアソシエイト・プロデューサーで大切にしたこと。",
    url: "https://www.instagram.com/p/DYeSf_aGe1T/"
  },
  {
    date: "2026.3.14",
    label: "Instagram",
    text: "俳優、モデル、司会、リポーター。優花子さんの自己紹介には、お芝居のほかにバスケや習字、お菓子作りなどの特技も。",
    url: "https://www.instagram.com/p/DV3Ms8Okt_E/",
    listedAt: "2026.12.27"
  },
  {
    date: "2026.1.18",
    label: "X",
    text: "秋田の映画館には『いぶりがっこ味のポップコーン』があるんです。大きな反響を呼んだ元投稿。",
    url: "https://x.com/mokoopy/status/2012824363620331966",
    listedAt: "2026.8.18"
  },
  {
    date: "2023.4.16",
    label: "X",
    text: "秋田犬をソフトクリームでPR🍦 優花子さんとレティエのコラボが、2023年4月16日の秋田魁新報に載りました。",
    url: "https://x.com/mokoopy/status/1647522075501015041",
    listedAt: "2027.1.1"
  }
];

const newsDateKey = (date: string) => {
  const [year = 0, month = 0, day = 0] = date.split(".").map(Number);
  return (year * 100 + month) * 100 + day;
};

export const listingDateOf = (item: NewsItem) => item.listedAt ?? item.date;

export const listingDateToUtcMs = (date: string) => {
  const [year, month, day] = date.split(".").map(Number);
  if (!year || !month) return undefined;
  return Date.UTC(year, month - 1, day || 1);
};

export const latestNewsListingDate = (items: readonly NewsItem[] = news) => {
  if (items.length === 0) return "—";
  return items.reduce((latest, item) => {
    const candidate = listingDateOf(item);
    return newsDateKey(candidate) > newsDateKey(latest) ? candidate : latest;
  }, listingDateOf(items[0]));
};
