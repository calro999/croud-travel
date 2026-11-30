import re

# S-2-1: 12月特集4本への上部リンクバナー
december_features_banner = '''
      {/* 12月厳選特集ハブリンク（S-2） */}
      <div className="my-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white shadow-md border border-emerald-800/30">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
            <span>✨</span><span>12月最新！年末駆け込み＆冬の4大特設特集</span>
          </span>
          <span className="text-[10px] text-emerald-200/80">12月31日締切・有効期限3年</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
          <a href="/features/furusato-tax-december-yearend-rush-luxury-stay" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>👑</span><span className="font-bold truncate">年末駆け込み最高峰宿</span>
          </a>
          <a href="/features/december-christmas-luxury-anniversary-hotel" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>🎄</span><span className="font-bold truncate">クリスマス記念日ホテル</span>
          </a>
          <a href="/features/december-snow-view-onsen-retreat" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>❄️</span><span className="font-bold truncate">雪見・冬ごもり名湯</span>
          </a>
          <a href="/features/december-year-end-gourmet-hotpot-ryokan" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>🍲</span><span className="font-bold truncate">年末ご褒美美食・蟹鍋</span>
          </a>
        </div>
      </div>
'''

# Core guide pages for S-2-1 and S-3
core_guides = [
    {
        'path': 'src/app/furusato/page.tsx',
        'key_metric_box': '''
      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-sm font-black text-amber-950 flex items-center gap-2">
          <span>📊</span><span>【早わかり結論】楽天ふるさと納税トラベルクーポンの重要数値</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">割引補助率</span>
            <span className="text-base font-black text-emerald-700">最大30%</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">実質自己負担</span>
            <span className="text-base font-black text-emerald-700">実質2,000円</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">クーポン有効期限</span>
            <span className="text-base font-black text-amber-800">利用開始から3年</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">年内控除締切</span>
            <span className="text-base font-black text-rose-700">12月31日 23:59</span>
          </div>
        </div>
      </div>
''',
        'target_pos': '<main className="max-w-7xl mx-auto px-4 py-8 space-y-12">'
    },
    {
        'path': 'src/app/furusato/simulator/page.tsx',
        'key_metric_box': '''
      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-4 p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-2">
        <h3 className="text-xs font-black text-amber-950 flex items-center gap-1.5">
          <span>📊</span><span>【控除上限と寄付の目安】年収別控除額と獲得クーポン額</span>
        </h3>
        <p className="text-xs text-stone-700 leading-relaxed">
          独身または共働きの場合、年収400万円で上限約42,000円（クーポン約12,000円分）、年収600万円で上限約77,000円（クーポン約23,000円分）、年収800万円で上限約129,000円（クーポン約38,000円分）が実質負担2,000円の目安です。
        </p>
      </div>
''',
        'target_pos': '<div className="max-w-4xl mx-auto px-4 py-8 space-y-8">'
    },
    {
        'path': 'src/app/furusato-tax-rakuten-travel-coupon-retroactive-discount-guide/page.tsx',
        'key_metric_box': '''
      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-sm font-black text-amber-950 flex items-center gap-2">
          <span>📊</span><span>【あとから割引の要点】キャンセル不要で最大30%割引</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">予約取り直し</span>
            <span className="text-sm font-black text-emerald-700">不要（既存予約OK）</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">利用開始日</span>
            <span className="text-sm font-black text-stone-800">寄付日の翌々日</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">適用期限</span>
            <span className="text-sm font-black text-amber-800">チェックイン前日</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">有効期限</span>
            <span className="text-sm font-black text-emerald-700">利用開始から3年</span>
          </div>
        </div>
      </div>
''',
        'target_pos': '<main className="max-w-4xl mx-auto px-4 py-12 space-y-12 leading-relaxed">'
    },
    {
        'path': 'src/app/furusato-tax-rice-and-travel-allowance-allocation-guide/page.tsx',
        'key_metric_box': '''
      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-sm font-black text-amber-950 flex items-center gap-2">
          <span>📊</span><span>【お米と旅行の黄金配分】生活防衛とお得な旅行の両立比率</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">おすすめ配分比率</span>
            <span className="text-sm font-black text-emerald-700">お米3割：旅行7割</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">お米（10kg目安）</span>
            <span className="text-sm font-black text-stone-800">寄付額約1.5万〜2万円</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">旅行クーポン活用</span>
            <span className="text-sm font-black text-amber-800">有効期限3年で安心</span>
          </div>
        </div>
      </div>
''',
        'target_pos': '<main className="max-w-4xl mx-auto px-4 py-12 space-y-12 leading-relaxed">'
    },
    {
        'path': 'src/app/furusato-tax-travel-beginners-complete-guide/page.tsx',
        'key_metric_box': '''
      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-sm font-black text-amber-950 flex items-center gap-2">
          <span>📊</span><span>【初心者向け基本数値】旅行クーポンの仕組みと利用の流れ</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">自己負担額</span>
            <span className="text-sm font-black text-emerald-700">実質2,000円</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">クーポン付与率</span>
            <span className="text-sm font-black text-emerald-700">寄付額の最大30%</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">ワンストップ上限</span>
            <span className="text-sm font-black text-stone-800">年間5自治体まで</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">有効期限</span>
            <span className="text-sm font-black text-amber-800">利用開始から3年</span>
          </div>
        </div>
      </div>
''',
        'target_pos': '<main className="max-w-4xl mx-auto px-4 py-12 space-y-12 leading-relaxed">'
    }
]

for g in core_guides:
    p = g['path']
    try:
        with open(p, 'r', encoding='utf-8') as f:
            c = f.read()
        target = g['target_pos']
        if target in c:
            # insert both banner (for S-2) and key metric box (for S-3)
            replacement = target + '\n' + december_features_banner + '\n' + g['key_metric_box']
            c_mod = c.replace(target, replacement, 1)
            with open(p, 'w', encoding='utf-8') as f:
                f.write(c_mod)
            print(f'Successfully added S-2 and S-3 blocks to {p}')
        else:
            print(f'Target not found in {p}')
    except Exception as e:
        print(f'Error updating {p}: {e}')
