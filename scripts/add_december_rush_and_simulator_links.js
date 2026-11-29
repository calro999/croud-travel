const fs = require('fs');
const path = require('path');

const appDir = path.join(process.cwd(), 'src/app');
const entries = fs.readdirSync(appDir);

let updatedCount = 0;

for (const entry of entries) {
  if (!entry.startsWith('furusato-tax-') || entry === 'furusato-tax-december-yearend-rush-guide') continue;
  const pagePath = path.join(appDir, entry, 'page.tsx');
  if (!fs.existsSync(pagePath)) continue;

  let code = fs.readFileSync(pagePath, 'utf8');
  let changed = false;

  // 1. 12月駆け込み完全ガイドへのリンクが無い場合、フッターナビ／関連記事に追加
  if (!code.includes('furusato-tax-december-yearend-rush-guide')) {
    const rushLinkHtml = `
      {/* 🚨 12月駆け込み完全ガイド＆上限シミュレーター内部リンク */}
      <section className="my-8 bg-amber-50/80 border border-amber-300 rounded-2xl p-5 text-xs text-amber-950 space-y-2">
        <h4 className="font-bold text-amber-900 flex items-center gap-1.5 text-sm">
          <span>🚨</span>
          <span>12月31日締切！ふるさと納税 駆け込み・控除上限お役立ちガイド</span>
        </h4>
        <p className="text-slate-700 leading-relaxed">
          年末の寄付締め切りは12月31日23:59まで（決済完了）。ワンストップ特例申請は翌年1月10日必着です。
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/furusato-tax-december-yearend-rush-guide/" className="font-bold text-amber-800 underline hover:text-amber-950">
            👉 【12月駆け込み完全ガイド】31日締切・失敗しない宿泊クーポン攻略 →
          </Link>
          <Link href="/furusato/simulator/" className="font-bold text-teal-800 underline hover:text-teal-950">
            📊 【控除シミュレーター】年収別上限額と残り枠を計算する →
          </Link>
          <Link href="/furusato/coupon-table/" className="font-bold text-teal-800 underline hover:text-teal-950">
            📋 【主要20自治体横断】宿泊クーポン比較一覧表 →
          </Link>
        </div>
      </section>
    `;

    // </article> の直前に挿入
    if (code.includes('</article>')) {
      code = code.replace('</article>', `${rushLinkHtml}\n    </article>`);
      changed = true;
    }
  }

  // 2. 「クーポン還元」の統一表記化
  if (code.includes('クーポン還元')) {
    code = code.replace(/クーポン還元/g, '寄付額の最大30%分のクーポン');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(pagePath, code, 'utf8');
    updatedCount++;
  }
}

console.log(`Successfully added December rush and simulator links to ${updatedCount} furusato articles.`);
