import re

all_faq_target = [
    'furusato',
    'furusato-tax-chiba-boso-kamogawa-autumn-stay',
    'furusato-tax-footbath-cafe-ashiyu-terrace-onsen-stay',
    'furusato-tax-three-great-stalactite-caves-stay',
    'furusato-tax-travel-beginners-complete-guide',
    'hokkaido-travel-budget-plan',
    'kanazawa-travel-budget-guide',
    'kanazawa-vs-kyoto-comparison',
    'kyoto-travel-budget-how-many-nights',
    'travel-savings-guide',
    'yamagata-zao-solo-retreat-onsen-stay'
]

removed_count = 0
for slug in all_faq_target:
    path = f'src/app/{slug}/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    orig = content

    # 1. Remove JSX script tags containing FAQPage
    # Match <script ... FAQPage ... </script> or <script ... FAQPage ... />
    lines = content.split('\n')
    new_lines = []
    skip = False
    in_faq_schema = False
    for line in lines:
        if 'const faqSchema =' in line and 'FAQPage' in line:
            in_faq_schema = True
            continue
        if in_faq_schema:
            if line.strip().endswith('};'):
                in_faq_schema = False
            continue

        if 'application/ld+json' in line and ('FAQPage' in line or 'faqSchema' in line):
            # check if single line
            if '/>' in line or '</script>' in line:
                continue
            else:
                skip = True
                continue
        if skip:
            if '/>' in line or '</script>' in line:
                skip = False
            continue

        new_lines.append(line)

    res = '\n'.join(new_lines)
    # also remove any remaining JSON stringify FAQPage
    res = re.sub(r'<script\s+type="application/ld\+json"\s+dangerouslySetInnerHTML=\{\{\s*__html:\s*JSON\.stringify\(\{"@context":"https://schema\.org","@type":"FAQPage".*?\}\)\s*\}\}\s*/>', '', res, flags=re.DOTALL)
    res = re.sub(r'<script\s+type="application/ld\+json"\s+dangerouslySetInnerHTML=\{\{\s*__html:\s*JSON\.stringify\(faqSchema\)\s*\}\}\s*/>', '', res, flags=re.DOTALL)

    if res != orig:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(res)
        removed_count += 1
        print(f'Successfully removed FAQPage JSON-LD from: {slug}')
    else:
        print(f'WARNING: No changes for: {slug}')

print(f'Total FAQPage JSON-LD removed: {removed_count} / {len(all_faq_target)}')
