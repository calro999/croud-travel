const fs = require("fs");
const path = require("path");

const OUT_QUEST_HTML = path.resolve(__dirname, "../out/quest/index.html");
fs.mkdirSync(path.dirname(OUT_QUEST_HTML), { recursive: true });

const html = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>旅宿クエスト｜5つの質問であなたにぴったりの宿と旅先を発見｜旅宿クラウド</title>
  <meta name="description" content="コース・テーマ・エリア・予算の5つの質問に答えるだけで、3,300本以上の宿泊ガイドと全国47都道府県の宿データから最適な旅先を提案する体験型クエスト。" />
  <link rel="canonical" href="https://croud-travel.pages.dev/quest/" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Noto Sans JP", sans-serif; background: #f8fafc; color: #0f172a; line-height: 1.6; }
    a { color: inherit; text-decoration: none; }
    button { font: inherit; cursor: pointer; border: none; background: none; }
    .container { max-width: 1024px; margin: 0 auto; padding: 24px 16px; }
    .nav { background: #fff; border-bottom: 1px solid #e2e8f0; padding: 12px 16px; }
    .nav-inner { max-width: 1024px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 700; }
    .brand { color: #064e3b; font-size: 16px; font-weight: 900; }
    .breadcrumb { font-size: 12px; color: #64748b; display: flex; gap: 8px; margin-bottom: 16px; }
    .breadcrumb a { color: #0f766e; font-weight: 700; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #fef3c7; color: #78350f; font-size: 11px; font-weight: 900; margin-bottom: 8px; }
    h1 { font-size: 26px; font-weight: 900; color: #064e3b; margin-bottom: 20px; }
    .stage {
      position: relative; border-radius: 24px; overflow: hidden; border: 2px solid rgba(251,191,36,.7);
      background: linear-gradient(135deg, #0f172a 0%, #064e3b 55%, #1e293b 100%);
      background-size: cover; background-position: center;
      color: #fff; min-height: 460px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,.2);
    }
    .stage-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; border-bottom: 1px solid rgba(255,255,255,.15); padding-bottom: 12px; }
    .quest-tag { padding: 4px 10px; border-radius: 999px; background: rgba(245,158,11,.2); border: 1px solid rgba(252,211,77,.4); color: #fde68a; font-size: 12px; font-weight: 900; }
    .gold-box { padding: 4px 12px; border-radius: 12px; background: rgba(69,26,3,.75); border: 1px solid rgba(251,191,36,.5); color: #fcd34d; font-size: 12px; font-weight: 900; }
    .dialog { margin: 16px 0; display: flex; align-items: center; gap: 16px; background: rgba(2,6,23,.82); border: 1px solid rgba(252,211,77,.4); border-radius: 16px; padding: 16px; }
    .dialog img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; border: 1px solid rgba(252,211,77,.5); flex-shrink: 0; }
    .dialog-name { font-size: 11px; font-weight: 900; color: #fcd34d; margin-bottom: 4px; }
    .dialog-text { font-size: 15px; font-weight: 700; min-height: 44px; }
    .grid { display: grid; gap: 12px; }
    .grid-2 { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
    .grid-3 { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
    .qbtn {
      text-align: left; padding: 16px; border-radius: 16px; background: rgba(255,255,255,.1);
      border: 1px solid rgba(255,255,255,.22); color: #fff; transition: transform .2s, box-shadow .2s, background .2s;
    }
    .qbtn:hover { background: rgba(255,255,255,.2); box-shadow: 0 0 18px rgba(251,191,36,.45); transform: translateY(-2px); }
    .qbtn-title { font-weight: 900; font-size: 14px; color: #fde68a; margin-bottom: 4px; }
    .qbtn-desc { font-size: 12px; color: #e2e8f0; }
    .cta-btn {
      display: inline-block; padding: 14px 32px; border-radius: 16px; background: #fbbf24; color: #0f172a;
      font-weight: 900; font-size: 16px; transition: transform .2s, box-shadow .2s;
    }
    .cta-btn:hover { background: #fcd34d; box-shadow: 0 0 18px rgba(251,191,36,.5); transform: translateY(-2px); }
    .card { padding: 14px; border-radius: 12px; background: rgba(2,6,23,.75); border: 1px solid rgba(255,255,255,.15); display: block; }
    .card:hover { background: rgba(15,23,42,.95); }
    .hotel-card { padding: 14px; border-radius: 12px; background: #fff; color: #0f172a; display: block; }
    .hotel-card:hover { background: #fffbeb; }
    .gacha-box { margin-top: 28px; background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 24px; text-align: center; }
    .gacha-res { max-width: 520px; margin: 16px auto 0; padding: 16px; border-radius: 16px; background: #ecfdf5; border: 1px solid #a7f3d0; }
    .stamp { animation: stampPop .4s cubic-bezier(.22,1,.36,1) forwards; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes stampPop { 0% { opacity: 0; transform: scale(1.7) rotate(-8deg); } 100% { opacity: 1; transform: scale(1) rotate(-3deg); } }
    .anim-up { animation: slideUp .35s ease-out; }
    .footer { margin-top: 40px; padding: 24px 16px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <header class="nav">
    <div class="nav-inner">
      <a href="/" class="brand">旅宿クラウド</a>
      <div style="display:flex;gap:16px;">
        <a href="/furusato/">ふるさと納税</a>
        <a href="/furusato/simulator/">控除シミュレーター</a>
        <a href="/quest/">旅宿クエスト</a>
      </div>
    </div>
  </header>

  <main class="container">
    <nav class="breadcrumb" aria-label="パンくずリスト">
      <a href="/">トップ</a><span>/</span><span>旅宿クエスト</span>
    </nav>
    <span class="badge">INTERACTIVE TRAVEL QUEST</span>
    <h1>旅宿クエスト — 運命の宿と旅先を探す冒険</h1>

    <div id="stage" class="stage">
      <div class="stage-header">
        <div style="display:flex;align-items:center;gap:8px;">
          <span id="quest-badge" class="quest-tag">PROLOGUE</span>
          <span id="course-badge" style="font-size:12px;font-weight:700;color:#a7f3d0;"></span>
        </div>
        <div id="gold-box" class="gold-box" style="display:none;"></div>
      </div>

      <div class="dialog">
        <img id="char-img" src="/quest-assets/char-normal.webp" alt="旅宿クエスト案内役" width="80" height="80" />
        <div>
          <div class="dialog-name">案内人・宿仙人</div>
          <div id="dialog-text" class="dialog-text"></div>
        </div>
      </div>

      <div id="step-body" class="anim-up"></div>
    </div>

    <section class="gacha-box">
      <h2 style="font-size:18px;font-weight:900;color:#064e3b;margin-bottom:8px;">🎲 ランダムな旅を楽しむ（旅宿ガチャ）</h2>
      <p style="font-size:12px;color:#475569;margin-bottom:16px;">3,300本以上の全記事から、運命の1記事をランダムで引き当てます。</p>
      <button id="gacha-btn" class="cta-btn" style="font-size:14px;padding:12px 24px;">🎁 ガチャを引く！</button>
      <div id="gacha-result" class="gacha-res" style="display:none;"></div>
    </section>
  </main>

  <footer class="footer">© 2026 旅宿クラウド</footer>

  <script>
  (function(){
    const COURSES = [
      { key:"furusato", label:"ふるさと納税でお得", desc:"実質2,000円で泊まれるトラベルクーポン旅", bg:"/quest-assets/bg-furusato.webp",
        themes:[
          {key:"onsen",label:"温泉でのんびり",desc:"名湯と露天風呂で癒やされる",title:"節約の錬金術師"},
          {key:"luxury",label:"高級旅館に泊まりたい",desc:"憧れのハイクラス宿をクーポンで",title:"賢明なる貴族"},
          {key:"resort",label:"リゾートで贅沢",desc:"海や絶景を望む非日常ステイ",title:"南風の開拓者"},
          {key:"town",label:"街歩きも楽しみたい",desc:"観光とグルメを欲張りに巡る",title:"町巡りの達人"}
        ]
      },
      { key:"family", label:"家族旅行", desc:"子どもも大人も笑顔になれる思い出の宿", bg:"/quest-assets/bg-highland.webp",
        themes:[
          {key:"onsen",label:"家族で温泉三昧",desc:"貸切風呂や広い大浴場が魅力",title:"絆を深める湯守"},
          {key:"gourmet",label:"バイキング・ご当地グルメ",desc:"お腹いっぱい食べられる食事重視",title:"満腹旅団の団長"},
          {key:"resort",label:"自然・アクティビティ",desc:"高原や海で思い切り遊ぶ",title:"自然界の探検隊"},
          {key:"town",label:"観光スポット巡り",desc:"水族館やテーマパーク拠点に",title:"笑顔の案内人"}
        ]
      },
      { key:"solo", label:"一人旅", desc:"誰にも気兼ねしない自由気ままなひとり時間", bg:"/quest-assets/bg-town.webp",
        themes:[
          {key:"onsen",label:"ひとり湯治・温泉",desc:"静かな湯船で心身をリセット",title:"孤高の湯治士"},
          {key:"sauna",label:"サウナで整う",desc:"話題のサウナと水風呂を堪能",title:"静寂の熱波師"},
          {key:"town",label:"城下町・レトロ街歩き",desc:"自分のペースで歴史とカフェ巡り",title:"気ままな吟遊詩人"},
          {key:"budget",label:"コスパ良く気楽に",desc:"駅近や素泊まりでスマートに滞在",title:"自由なる旅人"}
        ]
      },
      { key:"couple", label:"カップル・記念日", desc:"大切な人と過ごす特別なひととき", bg:"/quest-assets/bg-sea.webp",
        themes:[
          {key:"luxury",label:"記念日スイート・贅沢宿",desc:"非日常の空間で特別な夜を",title:"祝祭のロマンチスト"},
          {key:"onsen",label:"客室露天風呂で二人きり",desc:"プライベート温泉でゆったり",title:"湯けむりの恋人"},
          {key:"resort",label:"海辺・夜景リゾート",desc:"ロマンチックな絶景を独り占め",title:"星降る夜の旅人"},
          {key:"gourmet",label:"美食ディナーを堪能",desc:"旬の会席やフレンチに舌鼓",title:"美食の共鳴者"}
        ]
      },
      { key:"onsen", label:"温泉めぐり", desc:"日本各地の名湯・秘湯を巡る至福の旅", bg:"/quest-assets/bg-onsen.webp",
        themes:[
          {key:"onsen",label:"名湯・外湯めぐり",desc:"歴史ある温泉街を浴衣で歩く",title:"温泉ソムリエ"},
          {key:"nature",label:"雪見・絶景露天風呂",desc:"四季折々の景色と湯を楽しむ",title:"秘湯の求道者"},
          {key:"luxury",label:"老舗・高級温泉旅館",desc:"極上のおもてなしと源泉掛け流し",title:"湯宿の鑑定士"},
          {key:"sauna",label:"温泉＋サウナ満喫",desc:"天然温泉と本格サウナの贅沢コンボ",title:"整いの旅仙人"}
        ]
      },
      { key:"gourmet", label:"グルメ旅", desc:"旬の味覚・カニ・海鮮・地酒を味わう旅", bg:"/quest-assets/bg-town.webp",
        themes:[
          {key:"gourmet",label:"カニ・海鮮づくし",desc:"漁港直送の海の幸を堪能",title:"海味覚のハンター"},
          {key:"town",label:"食べ歩き＆ご当地グルメ",desc:"商店街や市場で名物を食べ尽くす",title:"街角の美食家"},
          {key:"onsen",label:"温泉宿の豪華会席",desc:"温泉のあとに地元の旬を味わう",title:"宴の指揮者"},
          {key:"luxury",label:"地酒・ブランド牛",desc:"銘酒と極上肉のマリアージュ",title:"至高の食道楽"}
        ]
      }
    ];
    const REGIONS = [
      {name:"北海道",prefs:[{slug:"hokkaido",name:"北海道"}]},
      {name:"東北",prefs:[{slug:"aomori",name:"青森県"},{slug:"iwate",name:"岩手県"},{slug:"miyagi",name:"宮城県"},{slug:"akita",name:"秋田県"},{slug:"yamagata",name:"山形県"},{slug:"fukushima",name:"福島県"}]},
      {name:"関東",prefs:[{slug:"ibaraki",name:"茨城県"},{slug:"tochigi",name:"栃木県"},{slug:"gunma",name:"群馬県"},{slug:"saitama",name:"埼玉県"},{slug:"chiba",name:"千葉県"},{slug:"tokyo",name:"東京都"},{slug:"kanagawa",name:"神奈川県"}]},
      {name:"中部",prefs:[{slug:"niigata",name:"新潟県"},{slug:"toyama",name:"富山県"},{slug:"ishikawa",name:"石川県"},{slug:"fukui",name:"福井県"},{slug:"yamanashi",name:"山梨県"},{slug:"nagano",name:"長野県"},{slug:"gifu",name:"岐阜県"},{slug:"shizuoka",name:"静岡県"},{slug:"aichi",name:"愛知県"}]},
      {name:"関西",prefs:[{slug:"mie",name:"三重県"},{slug:"shiga",name:"滋賀県"},{slug:"kyoto",name:"京都府"},{slug:"osaka",name:"大阪府"},{slug:"hyogo",name:"兵庫県"},{slug:"nara",name:"奈良県"},{slug:"wakayama",name:"和歌山県"}]},
      {name:"中国",prefs:[{slug:"tottori",name:"鳥取県"},{slug:"shimane",name:"島根県"},{slug:"okayama",name:"岡山県"},{slug:"hiroshima",name:"広島県"},{slug:"yamaguchi",name:"山口県"}]},
      {name:"四国",prefs:[{slug:"tokushima",name:"徳島県"},{slug:"kagawa",name:"香川県"},{slug:"ehime",name:"愛媛県"},{slug:"kochi",name:"高知県"}]},
      {name:"九州・沖縄",prefs:[{slug:"fukuoka",name:"福岡県"},{slug:"saga",name:"佐賀県"},{slug:"nagasaki",name:"長崎県"},{slug:"kumamoto",name:"熊本県"},{slug:"oita",name:"大分県"},{slug:"miyazaki",name:"宮崎県"},{slug:"kagoshima",name:"鹿児島県"},{slug:"okinawa",name:"沖縄県"}]}
    ];
    const BUDGETS = [
      {label:"〜30,000G",gold:30000,desc:"コスパ重視・気軽な旅"},
      {label:"30,000〜50,000G",gold:50000,desc:"バランス良く満喫"},
      {label:"50,000〜100,000G",gold:100000,desc:"ちょっと贅沢な温泉・美食"},
      {label:"贅沢に100,000G〜",gold:150000,desc:"最高峰の非日常ステイ"}
    ];

    let state = { step:0, course:null, theme:null, region:null, pref:null, gold:50000, articles:[], hotels:{}, gacha:null };
    const stage = document.getElementById("stage");
    const qBadge = document.getElementById("quest-badge");
    const cBadge = document.getElementById("course-badge");
    const goldBox = document.getElementById("gold-box");
    const charImg = document.getElementById("char-img");
    const dText = document.getElementById("dialog-text");
    const sBody = document.getElementById("step-body");
    let typeTimer = null;

    function typeSerif(msg) {
      clearInterval(typeTimer);
      dText.textContent = "";
      let i = 0;
      typeTimer = setInterval(() => {
        i++;
        dText.textContent = msg.slice(0, i);
        if (i >= msg.length) clearInterval(typeTimer);
      }, 20);
    }

    function render() {
      const cObj = COURSES.find(c => c.key === state.course);
      const tObj = cObj ? cObj.themes.find(t => t.key === state.theme) : null;
      qBadge.textContent = state.step === 0 ? "PROLOGUE" : state.step === 6 ? "QUEST CLEAR" : "QUEST " + state.step + " / 5";
      cBadge.textContent = cObj ? cObj.label : "";
      if (cObj && state.step > 0) {
        stage.style.backgroundImage = "linear-gradient(rgba(15,23,42,.72),rgba(15,23,42,.88)),url(" + cObj.bg + ")";
      } else {
        stage.style.backgroundImage = "linear-gradient(135deg,#0f172a 0%,#064e3b 55%,#1e293b 100%)";
      }

      if (state.step >= 5) {
        goldBox.style.display = "block";
        goldBox.textContent = "💰 所持ゴールド: " + state.gold.toLocaleString() + " G";
      } else {
        goldBox.style.display = "none";
      }

      sBody.className = "";
      void sBody.offsetWidth;
      sBody.className = "anim-up";

      if (state.step === 0) {
        charImg.src = "/quest-assets/char-normal.webp";
        typeSerif("ようこそ旅人よ！5つの質問に答えて、あなたにぴったりの宿と旅の物語を見つけよう。");
        sBody.innerHTML = '<div style="text-align:center;padding:16px 0;"><p style="font-size:13px;color:#e2e8f0;margin-bottom:16px;">3,300本以上の宿泊ガイドと全国47都道府県の宿データから、今の気分にぴったりの旅先を導き出します。</p><button id="start-btn" class="cta-btn">⚔️ 冒険を始める（Q1へ）</button></div>';
        document.getElementById("start-btn").onclick = () => { state.step = 1; render(); };
      } else if (state.step === 1) {
        charImg.src = "/quest-assets/char-normal.webp";
        typeSerif("まずは旅の目的（コース）を選ぶのじゃ！どれに惹かれるかな？");
        sBody.innerHTML = '<div class="grid grid-3">' + COURSES.map(c =>
          '<button class="qbtn" data-course="' + c.key + '"><div class="qbtn-title">' + c.label + '</div><div class="qbtn-desc">' + c.desc + '</div></button>'
        ).join("") + '</div>';
        sBody.querySelectorAll("[data-course]").forEach(btn => {
          btn.onclick = async () => {
            state.course = btn.dataset.course;
            charImg.src = "/quest-assets/char-joy.webp";
            const r = await fetch("/quest-data/articles-" + state.course + ".json");
            state.articles = r.ok ? await r.json() : [];
            state.step = 2; render();
          };
        });
      } else if (state.step === 2) {
        charImg.src = "/quest-assets/char-joy.webp";
        typeSerif("いい選択じゃ！次は、その旅で一番大切にしたいテーマを教えてくれ。");
        sBody.innerHTML = '<div class="grid grid-2">' + cObj.themes.map(t =>
          '<button class="qbtn" data-theme="' + t.key + '"><div class="qbtn-title" style="color:#a7f3d0;">' + t.label + '</div><div class="qbtn-desc">' + t.desc + '</div></button>'
        ).join("") + '</div>';
        sBody.querySelectorAll("[data-theme]").forEach(btn => {
          btn.onclick = () => { state.theme = btn.dataset.theme; state.step = 3; render(); };
        });
      } else if (state.step === 3) {
        charImg.src = "/quest-assets/char-think.webp";
        typeSerif("どの地方へ旅立とうか？迷ったら「おまかせ」でも大丈夫じゃよ。");
        sBody.innerHTML = '<div class="grid grid-3">' + REGIONS.map(r =>
          '<button class="qbtn" data-reg="' + r.name + '" style="font-weight:700;text-align:center;">' + r.name + '</button>'
        ).join("") + '<button class="qbtn" data-reg="おまかせ" style="font-weight:900;text-align:center;color:#fde68a;">🎲 おまかせ（全国）</button></div>';
        sBody.querySelectorAll("[data-reg]").forEach(btn => {
          btn.onclick = () => {
            state.region = btn.dataset.reg;
            if (state.region === "おまかせ") { state.pref = "all"; state.step = 5; }
            else { state.step = 4; }
            render();
          };
        });
      } else if (state.step === 4) {
        charImg.src = "/quest-assets/char-think.webp";
        typeSerif("具体的な都道府県を決めるのじゃ。気になる地はあるかな？");
        const prefs = (REGIONS.find(r => r.name === state.region) || {prefs:[]}).prefs;
        sBody.innerHTML = '<div class="grid grid-3">' + prefs.map(p =>
          '<button class="qbtn" data-pref="' + p.slug + '" style="font-weight:700;text-align:center;">' + p.name + '</button>'
        ).join("") + '<button class="qbtn" data-pref="all" style="font-weight:900;text-align:center;color:#fde68a;">🎲 おまかせ</button></div>';
        sBody.querySelectorAll("[data-pref]").forEach(btn => {
          btn.onclick = () => { state.pref = btn.dataset.pref; state.step = 5; render(); };
        });
      } else if (state.step === 5) {
        charImg.src = "/quest-assets/char-think.webp";
        typeSerif("最後に、今回の冒険の予算（ゴールド）を教えておくれ！");
        sBody.innerHTML = '<div class="grid grid-2">' + BUDGETS.map(b =>
          '<button class="qbtn" data-gold="' + b.gold + '"><div class="qbtn-title">' + b.label + '</div><div class="qbtn-desc">' + b.desc + '</div></button>'
        ).join("") + '</div>';
        sBody.querySelectorAll("[data-gold]").forEach(btn => {
          btn.onclick = async () => {
            state.gold = Number(btn.dataset.gold);
            if (Object.keys(state.hotels).length === 0) {
              const hr = await fetch("/quest-data/hotels-by-pref.json");
              if (hr.ok) state.hotels = await hr.json();
            }
            state.step = 6; render();
          };
        });
      } else if (state.step === 6) {
        charImg.src = "/quest-assets/char-celebrate.webp";
        const title = tObj ? tObj.title : "旅の達人";
        typeSerif("見事じゃ！「" + title + "」の称号を授けよう！");

        const targetPref = state.pref && state.pref !== "all" ? state.pref : null;
        let exact = state.articles.filter(a => (!state.theme || a.th.includes(state.theme)) && (!targetPref || a.p === targetPref));
        let scope = targetPref ? "pref" : (state.region && state.region !== "おまかせ" ? "region" : "all");
        if (exact.length === 0 && targetPref) { exact = state.articles.filter(a => a.p === targetPref); scope = "pref"; }
        if (exact.length === 0 && state.region && state.region !== "おまかせ") { exact = state.articles.filter(a => a.r === state.region); scope = "region"; }
        if (exact.length === 0) { exact = state.articles; scope = "all"; }

        const firstValid = exact.find(a => a.p !== "all");
        const resolvedPref = (scope === "pref" && targetPref) ? targetPref : (firstValid ? firstValid.p : "tokyo");
        const prefObj = REGIONS.flatMap(r => r.prefs).find(p => p.slug === resolvedPref);
        const resolvedPrefName = prefObj ? prefObj.name : (firstValid ? firstValid.pn : "全国");
        const displayArea = scope === "pref" ? resolvedPrefName : (scope === "region" ? state.region + "エリア（" + resolvedPrefName + "ほか）" : "全国（" + resolvedPrefName + "ほか）");

        const top3 = exact.slice(0, 3);
        const hotels = (state.hotels[resolvedPref] || []).slice(0, 3);
        const resHref = "/quest/result/" + state.course + "-" + resolvedPref + "/";

        let html = '<div style="display:flex;align-items:center;gap:16px;background:rgba(255,255,255,.1);border:1px solid rgba(252,211,77,.4);border-radius:16px;padding:16px;margin-bottom:20px;">' +
          '<img src="/quest-assets/emblem.webp" alt="冒険の紋章" class="stamp" style="width:64px;height:64px;object-fit:contain;" />' +
          '<div><div style="font-size:11px;font-weight:700;color:#fcd34d;">獲得称号</div>' +
          '<div style="font-size:22px;font-weight:900;">「' + title + '」</div>' +
          '<div style="font-size:12px;color:#a7f3d0;">おすすめエリア：' + displayArea + '（' + cObj.label + '）</div></div></div>';

        if (state.course === "furusato") {
          html += '<div style="padding:14px;border-radius:14px;background:rgba(6,78,59,.8);border:1px solid rgba(52,211,153,.5);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;">' +
            '<span style="font-size:13px;font-weight:700;color:#d1fae5;">🎁 宿泊クーポンで実質お得に！まずは控除上限額をチェックしましょう（PR）</span>' +
            '<a href="/furusato/simulator/" style="padding:8px 16px;border-radius:10px;background:#fbbf24;color:#0f172a;font-weight:900;font-size:12px;">控除シミュレーターへ →</a></div>';
        }

        html += '<div style="margin-bottom:20px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<h3 style="font-size:14px;font-weight:900;color:#fde68a;">📜 あなたにおすすめの旅ガイド（上位3件）</h3>' +
          '<a href="' + resHref + '" style="font-size:12px;color:#6ee7b7;text-decoration:underline;font-weight:700;">もっと見る →</a></div>' +
          '<div class="grid grid-3">' + top3.map(a =>
            '<a href="' + a.u + '" class="card"><div style="font-size:10px;font-weight:700;color:#fcd34d;margin-bottom:4px;">' + a.pn + '</div>' +
            '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">' + a.t + '</div>' +
            '<div style="font-size:11px;color:#cbd5e1;">' + a.d + '</div></a>'
          ).join("") + '</div></div>';

        if (hotels.length > 0) {
          html += '<div style="margin-bottom:20px;"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<h3 style="font-size:14px;font-weight:900;color:#fde68a;">🏨 ' + resolvedPrefName + 'の近くの宿（PR）</h3>' +
            '<span style="font-size:10px;color:#cbd5e1;">※価格は目安・最新の料金は楽天トラベルで確認</span></div>' +
            '<div class="grid grid-3">' + hotels.map(h =>
              '<a href="' + h.url + '" target="_blank" rel="sponsored noopener noreferrer" class="hotel-card">' +
              '<div style="font-size:12px;font-weight:900;margin-bottom:4px;">' + h.name + ' ↗（PR）</div>' +
              '<div style="font-size:11px;color:#475569;margin-bottom:4px;">' + (h.area || resolvedPrefName) + '</div>' +
              '<div style="font-size:12px;font-weight:700;color:#047857;">目安：' + h.price + '</div></a>'
            ).join("") + '</div></div>';
        }

        html += '<div style="text-align:center;border-top:1px solid rgba(255,255,255,.15);padding-top:16px;">' +
          '<canvas id="res-canvas" width="1200" height="630" style="width:100%;max-width:560px;border-radius:12px;border:1px solid rgba(252,211,77,.4);display:block;margin:0 auto 12px;"></canvas>' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">' +
          '<button id="dl-btn" class="cta-btn" style="font-size:12px;padding:10px 16px;background:#059669;color:#fff;">💾 結果カードをPNG保存</button>' +
          '<button id="share-btn" class="cta-btn" style="font-size:12px;padding:10px 16px;background:#0284c7;color:#fff;">📤 結果をシェアする</button>' +
          '<button id="retry-btn" class="cta-btn" style="font-size:12px;padding:10px 16px;background:rgba(255,255,255,.15);color:#fff;">🔄 もう一度冒険する</button>' +
          '</div></div>';

        sBody.innerHTML = html;

        const canvas = document.getElementById("res-canvas");
        const ctx = canvas.getContext("2d");
        const bgImg = new Image();
        bgImg.crossOrigin = "anonymous";
        bgImg.src = cObj.bg;
        bgImg.onload = () => {
          ctx.drawImage(bgImg, 0, 0, 1200, 630);
          ctx.fillStyle = "rgba(15,23,42,0.62)";
          ctx.fillRect(0, 0, 1200, 630);
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 6;
          ctx.strokeRect(32, 32, 1136, 566);
          ctx.fillStyle = "#fde68a"; ctx.font = "bold 28px sans-serif";
          ctx.fillText("旅宿クエスト 冒険の記録", 72, 96);
          ctx.fillStyle = "#ffffff"; ctx.font = "bold 54px sans-serif";
          ctx.fillText("称号：" + title, 72, 180);
          ctx.fillStyle = "#a7f3d0"; ctx.font = "bold 34px sans-serif";
          ctx.fillText(displayArea + " × " + cObj.label, 72, 245);
          ctx.fillStyle = "#e2e8f0"; ctx.font = "24px sans-serif";
          ctx.fillText("おすすめ記事: " + (top3[0] ? top3[0].t : "おすすめ宿泊ガイド").slice(0, 36), 72, 330);
          ctx.fillText("注目宿: " + (hotels[0] ? hotels[0].name : resolvedPrefName + "の宿").slice(0, 36), 72, 385);
          ctx.fillStyle = "#fbbf24"; ctx.font = "bold 24px sans-serif";
          ctx.fillText("旅宿クラウド | https://croud-travel.pages.dev/quest/", 72, 540);
        };

        document.getElementById("dl-btn").onclick = () => {
          const a = document.createElement("a");
          a.download = "tabiyado-quest-" + state.course + ".png";
          a.href = canvas.toDataURL("image/png");
          a.click();
        };
        document.getElementById("share-btn").onclick = () => {
          const shareUrl = "https://croud-travel.pages.dev" + resHref;
          const shareText = "旅宿クエストで「" + title + "」の称号を獲得！おすすめエリア：" + displayArea;
          window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) + "&url=" + encodeURIComponent(shareUrl), "_blank", "noopener,noreferrer");
        };
        document.getElementById("retry-btn").onclick = () => {
          state = { step:1, course:null, theme:null, region:null, pref:null, gold:50000, articles:[], hotels:state.hotels, gacha:state.gacha };
          render();
        };
      }
    }

    document.getElementById("gacha-btn").onclick = async () => {
      const btn = document.getElementById("gacha-btn");
      const resBox = document.getElementById("gacha-result");
      btn.textContent = "🔮 抽選中...";
      if (!state.gacha) {
        const r = await fetch("/quest-data/gacha-index.json");
        state.gacha = await r.json();
      }
      setTimeout(() => {
        const pick = state.gacha[Math.floor(Math.random() * state.gacha.length)];
        resBox.style.display = "block";
        resBox.innerHTML = '<div style="font-size:11px;font-weight:900;color:#047857;margin-bottom:6px;">✨ 運命の旅先が見つかりました！</div>' +
          '<a href="' + pick.u + '" style="font-size:14px;font-weight:900;color:#064e3b;text-decoration:underline;">' + pick.t + ' →</a>';
        btn.textContent = "🔄 もう一度ガチャを引く";
      }, 450);
    };

    render();
  })();
  </script>
</body>
</html>`;

fs.writeFileSync(OUT_QUEST_HTML, html, "utf-8");
console.log("Generated standalone out/quest/index.html:", Buffer.byteLength(html), "bytes");
