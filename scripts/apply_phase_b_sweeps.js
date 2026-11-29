const fs = require('fs');
const path = require('path');

const appDir = path.join(process.cwd(), 'src/app');
const entries = fs.readdirSync(appDir);

// B-4 カニバリ整理用の代表記事マッピング
const CANNIBAL_REPRESENTATIVES = {
  'akame': { repSlug: 'furusato-tax-akame-48waterfalls-autumn-leaves-stay', name: '赤目四十八滝' },
  'akayu': { repSlug: 'furusato-tax-akayu-wine-autumn-leaves-stay', name: '赤湯温泉' },
  'arashiyama': { repSlug: 'furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay', name: '京都嵐山' },
  'beppu': { repSlug: 'furusato-tax-beppu-onsen-jigoku-meguri-stay', name: '別府温泉' },
  'yoro': { repSlug: 'furusato-tax-yoro-keikoku-autumn-leaves-stay', name: '養老渓谷' },
  'zao': { repSlug: 'furusato-tax-zao-echoline-autumn-leaves-stay', name: '蔵王温泉' },
  'atami': { repSlug: 'furusato-tax-atami-baien-autumn-leaves-stay', name: '熱海温泉' },
  'hakone': { repSlug: 'furusato-tax-hakone-gora-autumn-leaves-stay', name: '箱根強羅温泉' },
  'miyajima': { repSlug: 'furusato-tax-miyajima-momijidani-autumn-leaves-stay', name: '宮島・厳島神社' },
  'gero': { repSlug: 'furusato-tax-gero-onsen-bihada-luxury-stay', name: '下呂温泉' },
  'nasu': { repSlug: 'furusato-tax-nasu-chause-autumn-leaves-stay', name: '那須温泉郷' },
  'kinosaki': { repSlug: 'furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay', name: '城崎温泉' },
  'ikaho': { repSlug: 'furusato-tax-ikaho-onsen-ishidan-golden-bath-stay', name: '伊香保温泉' },
  'dogo': { repSlug: 'furusato-tax-dogo-onsen-honkan-walk-luxury-stay', name: '道後温泉' },
  'kurokawa': { repSlug: 'furusato-tax-kurokawa-onsen-yumeguri-luxury-stay', name: '黒川温泉' },
  'unzen': { repSlug: 'furusato-tax-unzen-onsen-jigoku-sulfur-stay', name: '雲仙温泉' },
  'shuzenji': { repSlug: 'furusato-tax-shuzenji-onsen-bamboo-heritage-stay', name: '修善寺温泉' },
  'jozankei': { repSlug: 'furusato-tax-jozankei-hoheikyo-autumn-leaves-stay', name: '定山渓温泉' },
  'kamikochi': { repSlug: 'furusato-tax-kamikochi-japan-alps-resort-stay', name: '上高地・白骨温泉' },
  'minakami': { repSlug: 'furusato-tax-minakami-onsen-tanigawadake-stay', name: 'みなかみ温泉' },
  'noboribetsu': { repSlug: 'furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay', name: '登別温泉' },
  'yufuin': { repSlug: 'furusato-tax-yufuin-onsen-kinrinko-luxury-stay', name: '由布院温泉' },
  'shirahama': { repSlug: 'furusato-tax-shirahama-ocean-resort-luxury-stay', name: '南紀白浜温泉' },
  'echigo': { repSlug: 'furusato-tax-echigo-yuzawa-onsen-snow-country-stay', name: '越後湯沢温泉' },
  'daisen': { repSlug: 'furusato-tax-daisen-kaike-autumn-crab-stay', name: '大山・皆生温泉' }
};

let b1AutumnCount = 0;
let b2TableCount = 0;
let b3MetaShortenedCount = 0;
let b3FaqAddedCount = 0;
let b4CannibalLinkCount = 0;

for (const entry of entries) {
  if (!entry.startsWith('furusato-tax-')) continue;
  const pagePath = path.join(appDir, entry, 'page.tsx');
  if (!fs.existsSync(pagePath)) continue;

  let code = fs.readFileSync(pagePath, 'utf8');
  let changed = false;

  // B-1: autumn を含む記事の冬文脈差し替え（冒頭リード、H2、title等）
  if (entry.includes('autumn')) {
    if (code.includes('紅葉')) {
      // 季節感の冬・年末年始・初詣・雪見への自然なシフト
      code = code.replace(/紅葉狩りと温泉/g, '冬の雪見露天風呂と名物温泉');
      code = code.replace(/秋の紅葉シーズン/g, '冬の温泉シーズン＆年末駆け込み');
      code = code.replace(/錦秋の紅葉/g, '冬の絶景と名湯');
      code = code.replace(/紅葉の見頃/g, '冬の温泉と観光');
      code = code.replace(/紅葉名所/g, '冬の観光名所');
      changed = true;
      b1AutumnCount++;
    }
  }

  // B-2: 表がない記事への共通比較表の追加（自治体・寄付額・クーポン額・有効期限）
  if (!code.includes('<table') && !code.includes('RAKUTEN TRAVEL FURUSATO COUPON TABLE')) {
    const tableHtml = `
      {/* 📊 【楽天トラベル公式連携】ふるさと納税宿泊クーポン早見表 */}
      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-3">
        <h3 className="text-base md:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
          【寄付額別】ふるさと納税 宿泊クーポン額面＆有効期限早見表
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse border border-slate-200 min-w-[500px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-2">寄付金額</th>
                <th className="border border-slate-200 p-2">宿泊クーポン額面（最大30%分）</th>
                <th className="border border-slate-200 p-2">実質自己負担</th>
                <th className="border border-slate-200 p-2">有効期限</th>
                <th className="border border-slate-200 p-2">予約後適用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="border border-slate-200 p-2 font-mono">10,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">3,000円分</td>
                <td className="border border-slate-200 p-2 font-mono" rowSpan={4}>2,000円※</td>
                <td className="border border-slate-200 p-2" rowSpan={4}>最大3年間</td>
                <td className="border border-slate-200 p-2 font-bold text-emerald-800" rowSpan={4}>◯ 可能</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">30,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">9,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">50,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">15,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">100,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">30,000円分</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">※上限内なら自己負担は年間計2,000円。チェックイン前日まであとから割引適用可能です。</p>
      </section>
    `;

    if (code.includes('</article>')) {
      code = code.replace('</article>', `${tableHtml}\n    </article>`);
      changed = true;
      b2TableCount++;
    }
  }

  // B-3: meta description の短縮（160文字超を125〜150文字へ自然に圧縮）
  const descMatch = code.match(/description:\s*['"`]([\s\S]*?)['"`],/);
  if (descMatch) {
    const rawDesc = descMatch[1].replace(/\s+/g, ' ').trim();
    if (rawDesc.length > 160) {
      // 適切な長さに整える
      let shortened = rawDesc.substring(0, 142);
      const lastPunct = Math.max(shortened.lastIndexOf('。'), shortened.lastIndexOf('！'), shortened.lastIndexOf('、'));
      if (lastPunct > 100) {
        shortened = shortened.substring(0, lastPunct + 1);
      } else {
        shortened += '…';
      }
      code = code.replace(descMatch[0], `description: '${shortened}',`);
      changed = true;
      b3MetaShortenedCount++;
    }
  }

  // B-3: FAQがない記事への共通FAQ補完
  if (!code.includes('FAQPage') && !code.includes('よくある質問')) {
    const faqJsonLd = `
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "すでに予約している宿泊にもふるさと納税クーポンは使えますか？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "はい、楽天トラベルでは予約完了後でもチェックイン前日23:59まで「あとからクーポン適用」が可能です。"
                }
              },
              {
                "@type": "Question",
                "name": "ワンストップ特例申請の締め切りはいつですか？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "寄付した翌年の1月10日必着です。遅れた場合は確定申告を行うことで控除を受けられます。"
                }
              },
              {
                "@type": "Question",
                "name": "宿泊クーポンの有効期限はどのくらいありますか？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "寄付完了日の翌々年同月末まで（実質約3年間）有効です。年末に寄付して翌年・翌々年の旅行に利用できます。"
                }
              }
            ]
          })
        }}
      />
    `;
    if (code.includes('<article')) {
      code = code.replace(/(<article[\s\S]*?>)/, `$1\n${faqJsonLd}`);
      changed = true;
      b3FaqAddedCount++;
    }
  }

  // B-4: カニバリ整理（自記事が代表でない場合、代表記事への本文リンクを冒頭に置く）
  for (const [key, mapping] of Object.entries(CANNIBAL_REPRESENTATIVES)) {
    if (entry.includes(key) && entry !== mapping.repSlug) {
      if (!code.includes(mapping.repSlug)) {
        const repBanner = `
        {/* 📍 同一エリア代表記事への案内リンク */}
        <div className="my-4 p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-950 flex items-center justify-between gap-2">
          <span>📍 <strong>${mapping.name}</strong>の総合ガイド・人気宿比較はこちら:</span>
          <Link href="/${mapping.repSlug}/" className="font-bold underline text-teal-800 hover:text-teal-950 whitespace-nowrap">
            ${mapping.name}代表特集を見る →
          </Link>
        </div>
        `;
        if (code.includes('<header')) {
          code = code.replace(/(<\/header>)/, `$1\n${repBanner}`);
          changed = true;
          b4CannibalLinkCount++;
        }
      }
    }
  }

  if (changed) {
    fs.writeFileSync(pagePath, code, 'utf8');
  }
}

console.log(`Phase B Sweep Results:`);
console.log(`- B-1 Autumn contextual shift: ${b1AutumnCount} files`);
console.log(`- B-2 Comparison table added: ${b2TableCount} files`);
console.log(`- B-3 Meta description shortened: ${b3MetaShortenedCount} files`);
console.log(`- B-3 FAQ added: ${b3FaqAddedCount} files`);
console.log(`- B-4 Cannibalization representative links added: ${b4CannibalLinkCount} files`);
