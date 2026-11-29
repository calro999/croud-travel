const fs = require('fs');
const path = require('path');

const appDir = path.join(process.cwd(), 'src/app');
const entries = fs.readdirSync(appDir).filter(e => e.startsWith('furusato-tax-'));

let added = 0;

for (const entry of entries) {
  const p = path.join(appDir, entry, 'page.tsx');
  if (!fs.existsSync(p)) continue;
  let code = fs.readFileSync(p, 'utf8');

  if (!code.includes('FAQPage') && !code.includes('よくある質問')) {
    const faqBlock = `
      {/* ❓ よくある質問 FAQ（ワンストップ期限・有効期限・あとから適用） */}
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
                  "text": "寄付した翌年の1月10日必着です。遅れた場合は確定申告を行うことで税金控除を受けられます。"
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
      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-3">
        <h3 className="text-base md:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
          よくある質問（FAQ）
        </h3>
        <div className="space-y-3 text-xs md:text-sm">
          <div>
            <div className="font-bold text-teal-900">Q. すでに予約している宿泊にもクーポンは使えますか？</div>
            <p className="text-slate-600 mt-0.5">A. はい、チェックイン前日23:59までなら予約後にマイページから「あとからクーポン適用」が可能です。</p>
          </div>
          <div>
            <div className="font-bold text-teal-900">Q. ワンストップ特例申請の提出期限はいつですか？</div>
            <p className="text-slate-600 mt-0.5">A. 寄付した翌年の1月10日必着です。スマートフォンによるオンラインワンストップ申請にも対応しています。</p>
          </div>
          <div>
            <div className="font-bold text-teal-900">Q. 宿泊クーポンの有効期限はどのくらいありますか？</div>
            <p className="text-slate-600 mt-0.5">A. 寄付完了日の翌々年同月末まで（最長3年間）利用可能です。年末に寄付して来年以降の旅行に使えます。</p>
          </div>
        </div>
      </section>
    `;

    if (code.includes('</article>')) {
      code = code.replace('</article>', `${faqBlock}\n    </article>`);
      fs.writeFileSync(p, code, 'utf8');
      added++;
    }
  }
}

console.log(`Successfully added FAQs to ${added} articles.`);
