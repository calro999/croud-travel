const fs = require('fs');
const path = require('path');

const rankPath = path.join(process.cwd(), 'src/data/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide.json');
if (fs.existsSync(rankPath)) {
  const data = JSON.parse(fs.readFileSync(rankPath, 'utf8'));
  
  // 地名記事への送客リンク集をsummaryまたはcontent末尾に自然に追加
  const destinationLinks = `

### 📍 エリア別 ふるさと納税宿泊クーポン完全攻略
- [【群馬・草津温泉】湯畑散策と名湯掛け流し老舗旅館ガイド](/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/)
- [【神奈川・箱根強羅】客室露天風呂と大涌谷の絶景名宿ガイド](/furusato-tax-hakone-gora-autumn-leaves-stay/)
- [【兵庫・有馬温泉】金泉・銀泉の濁り湯と神戸牛会席ガイド](/furusato-tax-arima-onsen-kinsen-ginsen-luxury-stay/)
- [【兵庫・城崎温泉】七大外湯めぐりと松葉ガニ名旅館ガイド](/furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay/)
- [【岐阜・下呂温泉】日本三名泉の美肌湯と飛騨牛会席ガイド](/furusato-tax-gero-onsen-bihada-luxury-stay/)
- [【大分・別府温泉】地獄めぐりと源泉かけ流し湯治宿ガイド](/furusato-tax-beppu-onsen-jigoku-meguri-stay/)
- [【大分・由布院温泉】金鱗湖の朝霧と由布岳を望む離れ宿ガイド](/furusato-tax-yufuin-onsen-kinrinko-luxury-stay/)
- [【山形・銀山温泉】白銀の大正ロマンとガス灯雪景色ガイド](/furusato-tax-ginzan-onsen-taisho-romantic-stay/)
- [【北海道・登別温泉】地獄谷の雪景色と9つの名湯泉質ガイド](/furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay/)
- [【長野・軽井沢】暖炉付きヴィラと白銀の星空リゾートガイド](/furusato-tax-karuizawa-luxury-resort-villa-stay/)
- [【京都・嵐山】渡月橋・竹林の小径と嵐山温泉おすすめ宿ガイド](/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/)
- [【広島・宮島】嚴島神社を望む海見え露天と名物牡蠣会席ガイド](/furusato-tax-miyajima-momijidani-autumn-leaves-stay/)
- [【12月駆け込み完全ガイド】31日締切・失敗しない宿泊クーポン攻略](/furusato-tax-december-yearend-rush-guide/)
- [【主要20自治体横断】ふるさと納税旅行クーポン比較一覧表](/furusato/coupon-table/)
- [【年収別目安】控除上限額シミュレーターで残り枠を計算](/furusato/simulator/)
  `;

  if (data.review && !data.review.includes('エリア別 ふるさと納税宿泊クーポン完全攻略')) {
    data.review += destinationLinks;
  }
  if (data.summary && !data.summary.includes('エリア別 ふるさと納税宿泊クーポン完全攻略')) {
    data.summary += destinationLinks;
  }

  fs.writeFileSync(rankPath, JSON.stringify(data, null, 2), 'utf8');
  console.log('Successfully enriched destination links in luxury ryokan ranking article.');
}
