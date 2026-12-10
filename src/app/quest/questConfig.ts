export type CourseKey = "furusato" | "family" | "solo" | "couple" | "onsen" | "gourmet";

export interface ThemeOption {
  key: string;
  label: string;
  desc: string;
  title: string; // 称号
}

export interface CourseOption {
  key: CourseKey;
  label: string;
  desc: string;
  bg: string;
  themes: ThemeOption[];
}

export const COURSES: CourseOption[] = [
  {
    key: "furusato",
    label: "ふるさと納税でお得",
    desc: "実質2,000円で泊まれるトラベルクーポン旅",
    bg: "/quest-assets/bg-furusato.webp",
    themes: [
      { key: "onsen", label: "温泉でのんびり", desc: "名湯と露天風呂で癒やされる", title: "節約の錬金術師" },
      { key: "luxury", label: "高級旅館に泊まりたい", desc: "憧れのハイクラス宿をクーポンで", title: "賢明なる貴族" },
      { key: "resort", label: "リゾートで贅沢", desc: "海や絶景を望む非日常ステイ", title: "南風の開拓者" },
      { key: "town", label: "街歩きも楽しみたい", desc: "観光とグルメを欲張りに巡る", title: "町巡りの達人" },
    ],
  },
  {
    key: "family",
    label: "家族旅行",
    desc: "子どもも大人も笑顔になれる思い出の宿",
    bg: "/quest-assets/bg-highland.webp",
    themes: [
      { key: "onsen", label: "家族で温泉三昧", desc: "貸切風呂や広い大浴場が魅力", title: "絆を深める湯守" },
      { key: "gourmet", label: "バイキング・ご当地グルメ", desc: "お腹いっぱい食べられる食事重視", title: "満腹旅団の団長" },
      { key: "resort", label: "自然・アクティビティ", desc: "高原や海で思い切り遊ぶ", title: "自然界の探検隊" },
      { key: "town", label: "観光スポット巡り", desc: "水族館やテーマパーク拠点に", title: "笑顔の案内人" },
    ],
  },
  {
    key: "solo",
    label: "一人旅",
    desc: "誰にも気兼ねしない自由気ままなひとり時間",
    bg: "/quest-assets/bg-town.webp",
    themes: [
      { key: "onsen", label: "ひとり湯治・温泉", desc: "静かな湯船で心身をリセット", title: "孤高の湯治士" },
      { key: "sauna", label: "サウナで整う", desc: "話題のサウナと水風呂を堪能", title: "静寂の熱波師" },
      { key: "town", label: "城下町・レトロ街歩き", desc: "自分のペースで歴史とカフェ巡り", title: "気ままな吟遊詩人" },
      { key: "budget", label: "コスパ良く気楽に", desc: "駅近や素泊まりでスマートに滞在", title: "自由なる旅人" },
    ],
  },
  {
    key: "couple",
    label: "カップル・記念日",
    desc: "大切な人と過ごす特別なひととき",
    bg: "/quest-assets/bg-sea.webp",
    themes: [
      { key: "luxury", label: "記念日スイート・贅沢宿", desc: "非日常の空間で特別な夜を", title: "祝祭のロマンチスト" },
      { key: "onsen", label: "客室露天風呂で二人きり", desc: "プライベート温泉でゆったり", title: "湯けむりの恋人" },
      { key: "resort", label: "海辺・夜景リゾート", desc: "ロマンチックな絶景を独り占め", title: "星降る夜の旅人" },
      { key: "gourmet", label: "美食ディナーを堪能", desc: "旬の会席やフレンチに舌鼓", title: "美食の共鳴者" },
    ],
  },
  {
    key: "onsen",
    label: "温泉めぐり",
    desc: "日本各地の名湯・秘湯を巡る至福の旅",
    bg: "/quest-assets/bg-onsen.webp",
    themes: [
      { key: "onsen", label: "名湯・外湯めぐり", desc: "歴史ある温泉街を浴衣で歩く", title: "温泉ソムリエ" },
      { key: "nature", label: "雪見・絶景露天風呂", desc: "四季折々の景色と湯を楽しむ", title: "秘湯の求道者" },
      { key: "luxury", label: "老舗・高級温泉旅館", desc: "極上のおもてなしと源泉掛け流し", title: "湯宿の鑑定士" },
      { key: "sauna", label: "温泉＋サウナ満喫", desc: "天然温泉と本格サウナの贅沢コンボ", title: "整いの旅仙人" },
    ],
  },
  {
    key: "gourmet",
    label: "グルメ旅",
    desc: "旬の味覚・カニ・海鮮・地酒を味わう旅",
    bg: "/quest-assets/bg-town.webp",
    themes: [
      { key: "gourmet", label: "カニ・海鮮づくし", desc: "漁港直送の海の幸を堪能", title: "海味覚のハンター" },
      { key: "town", label: "食べ歩き＆ご当地グルメ", desc: "商店街や市場で名物を食べ尽くす", title: "街角の美食家" },
      { key: "onsen", label: "温泉宿の豪華会席", desc: "温泉のあとに地元の旬を味わう", title: "宴の指揮者" },
      { key: "luxury", label: "地酒・ブランド牛", desc: "銘酒と極上肉のマリアージュ", title: "至高の食道楽" },
    ],
  },
];

export const REGIONS: { name: string; prefs: { slug: string; name: string }[] }[] = [
  { name: "北海道", prefs: [{ slug: "hokkaido", name: "北海道" }] },
  {
    name: "東北",
    prefs: [
      { slug: "aomori", name: "青森県" },
      { slug: "iwate", name: "岩手県" },
      { slug: "miyagi", name: "宮城県" },
      { slug: "akita", name: "秋田県" },
      { slug: "yamagata", name: "山形県" },
      { slug: "fukushima", name: "福島県" },
    ],
  },
  {
    name: "関東",
    prefs: [
      { slug: "ibaraki", name: "茨城県" },
      { slug: "tochigi", name: "栃木県" },
      { slug: "gunma", name: "群馬県" },
      { slug: "saitama", name: "埼玉県" },
      { slug: "chiba", name: "千葉県" },
      { slug: "tokyo", name: "東京都" },
      { slug: "kanagawa", name: "神奈川県" },
    ],
  },
  {
    name: "中部",
    prefs: [
      { slug: "niigata", name: "新潟県" },
      { slug: "toyama", name: "富山県" },
      { slug: "ishikawa", name: "石川県" },
      { slug: "fukui", name: "福井県" },
      { slug: "yamanashi", name: "山梨県" },
      { slug: "nagano", name: "長野県" },
      { slug: "gifu", name: "岐阜県" },
      { slug: "shizuoka", name: "静岡県" },
      { slug: "aichi", name: "愛知県" },
    ],
  },
  {
    name: "関西",
    prefs: [
      { slug: "mie", name: "三重県" },
      { slug: "shiga", name: "滋賀県" },
      { slug: "kyoto", name: "京都府" },
      { slug: "osaka", name: "大阪府" },
      { slug: "hyogo", name: "兵庫県" },
      { slug: "nara", name: "奈良県" },
      { slug: "wakayama", name: "和歌山県" },
    ],
  },
  {
    name: "中国",
    prefs: [
      { slug: "tottori", name: "鳥取県" },
      { slug: "shimane", name: "島根県" },
      { slug: "okayama", name: "岡山県" },
      { slug: "hiroshima", name: "広島県" },
      { slug: "yamaguchi", name: "山口県" },
    ],
  },
  {
    name: "四国",
    prefs: [
      { slug: "tokushima", name: "徳島県" },
      { slug: "kagawa", name: "香川県" },
      { slug: "ehime", name: "愛媛県" },
      { slug: "kochi", name: "高知県" },
    ],
  },
  {
    name: "九州・沖縄",
    prefs: [
      { slug: "fukuoka", name: "福岡県" },
      { slug: "saga", name: "佐賀県" },
      { slug: "nagasaki", name: "長崎県" },
      { slug: "kumamoto", name: "熊本県" },
      { slug: "oita", name: "大分県" },
      { slug: "miyazaki", name: "宮崎県" },
      { slug: "kagoshima", name: "鹿児島県" },
      { slug: "okinawa", name: "沖縄県" },
    ],
  },
];

export const BUDGETS = [
  { key: "30000", label: "〜30,000G", gold: 30000, desc: "コスパ重視・気軽な旅" },
  { key: "50000", label: "30,000〜50,000G", gold: 50000, desc: "バランス良く満喫" },
  { key: "100000", label: "50,000〜100,000G", gold: 100000, desc: "ちょっと贅沢な温泉・美食" },
  { key: "150000", label: "贅沢に100,000G〜", gold: 150000, desc: "最高峰の非日常ステイ" },
];
