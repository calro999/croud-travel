import os

# R-3: Replace informal expressions with official definition:
# '有効期限は利用開始日（寄付日の翌々日）から3年間'

replacements = [
    (
        '寄付翌日から最大3年間使える宿泊クーポンで、行きたかった憧れの名宿を今すぐお得にリザーブ',
        '利用開始日（寄付日の翌々日）から3年間使える宿泊クーポンで、行きたかった憧れの名宿を今すぐお得にリザーブ'
    ),
    (
        'クーポンの有効期限は寄付日の翌日から最大3年間と非常に長いため、年末の枠消化で寄付しておき、翌年の大型連休や記念日旅行に充てる計画も安心です。',
        'クーポンの有効期限は利用開始日（寄付日の翌々日）から3年間と非常に長いため、年末の枠消化で寄付しておき、翌年の大型連休や記念日旅行に充てる計画も安心です。'
    ),
    (
        'クーポンの有効期限は寄付翌日から「最長3年間」です。',
        'クーポンの有効期限は「利用開始日（寄付日の翌々日）から3年間」です。'
    ),
    (
        '有効期限は寄付翌日から最長3年間あるため、年末に寄付して翌年の連休や旅行に利用できます。',
        '有効期限は利用開始日（寄付日の翌々日）から3年間あるため、年末に寄付して翌年の連休や旅行に利用できます。'
    ),
    (
        '有効期限が寄付翌日から最長3年間あり、すでに予約済みの宿泊にもあとから割引を適用できます',
        '有効期限が利用開始日（寄付日の翌々日）から3年間あり、すでに予約済みの宿泊にもあとから割引を適用できます'
    ),
    (
        '有効期限が寄付翌日から「最長3年間」',
        '有効期限が利用開始日（寄付日の翌々日）から「3年間」'
    ),
    (
        '寄付決済は夜23時前までに完了させ、寄付翌日以降に付与されるクーポンを使ってゆっくり旅行予約を行いましょう（有効期限は最長3年）。',
        '寄付決済は夜23時前までに完了させ、寄付翌々日以降に利用開始となるクーポンを使ってゆっくり旅行予約を行いましょう（有効期限は利用開始日から3年間）。'
    )
]

total_replaced_files = 0
total_replacements = 0

for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith(('.tsx', '.ts', '.jsx', '.js', '.json')):
            path = os.path.join(root, f)
            with open(path, 'r', encoding='utf-8', errors='ignore') as fp:
                c = fp.read()
            c_mod = c
            file_changed = False
            for old_text, new_text in replacements:
                if old_text in c_mod:
                    count = c_mod.count(old_text)
                    c_mod = c_mod.replace(old_text, new_text)
                    total_replacements += count
                    file_changed = True
            if file_changed:
                with open(path, 'w', encoding='utf-8') as fp:
                    fp.write(c_mod)
                total_replaced_files += 1
                print(f'Updated {path}')

print(f'Done R-3: {total_replacements} replacements across {total_replaced_files} files.')
