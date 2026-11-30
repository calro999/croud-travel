with open('src/app/furusato/page.tsx', 'r', encoding='utf-8') as f:
    c = f.read()
# remove jsonLdFaq declaration and script tag
import re
c = re.sub(r'  const jsonLdFaq = \{.*?  \};\n', '', c, flags=re.DOTALL)
c = c.replace('<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />\n', '')
with open('src/app/furusato/page.tsx', 'w', encoding='utf-8') as f:
    f.write(c)
print('furusato done')

with open('src/app/furusato-tax-travel-beginners-complete-guide/page.tsx', 'r', encoding='utf-8') as f:
    c = f.read()
c = re.sub(r'  const jsonLd = \{.*?  \};\n', '', c, flags=re.DOTALL)
c = c.replace('<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />\n', '')
with open('src/app/furusato-tax-travel-beginners-complete-guide/page.tsx', 'w', encoding='utf-8') as f:
    f.write(c)
print('furusato-tax-travel-beginners-complete-guide done')

with open('src/app/travel-savings-guide/page.tsx', 'r', encoding='utf-8') as f:
    c = f.read()
c = re.sub(r'  const jsonLd = \{.*?  \};\n', '', c, flags=re.DOTALL)
c = c.replace('<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />\n', '')
with open('src/app/travel-savings-guide/page.tsx', 'w', encoding='utf-8') as f:
    f.write(c)
print('travel-savings-guide done')
