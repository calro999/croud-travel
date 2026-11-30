import os

# 1. Update jozankei
p1 = 'src/app/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/page.tsx'
with open(p1, 'r', encoding='utf-8') as f:
    c1 = f.read()
c1_mod = c1.replace('/furusato-tax-niseko-powder-snow-luxury-resort-stay/', '/furusato-tax-niseko-luxury-resort-powder-snow-stay/')
if c1 != c1_mod:
    with open(p1, 'w', encoding='utf-8') as f:
        f.write(c1_mod)
    print('Updated jozankei page.tsx!')
else:
    print('jozankei already updated or not found')

# 2. Update prefectures/[pref]/page.tsx
p2 = 'src/app/prefectures/[pref]/page.tsx'
with open(p2, 'r', encoding='utf-8') as f:
    c2 = f.read()

target_link = 'href={`/posts/${prefInfo.slug}-hotels-selection-guide/`}'
replacement_link = 'href={prefInfo.slug === "ishikawa" ? "/kanazawa/" : `/posts/${prefInfo.slug}-hotels-selection-guide/`}'
if target_link in c2:
    c2_mod = c2.replace(target_link, replacement_link)
    with open(p2, 'w', encoding='utf-8') as f:
        f.write(c2_mod)
    print('Updated prefectures/[pref]/page.tsx for ishikawa link!')
else:
    print('prefectures already updated or target not found')

# 3. Update sitemap/page.tsx
p3 = 'src/app/sitemap/page.tsx'
with open(p3, 'r', encoding='utf-8') as f:
    c3 = f.read()

code_to_find = '''            featurePages.push({
              slug: entry.name,
              title: cleanTitle
            });'''

code_to_replace = '''            // check if redirected
            let href = `/${entry.name}`;
            try {
              const redirectsFile = path.join(process.cwd(), "public", "_redirects");
              if (fs.existsSync(redirectsFile)) {
                const lines = fs.readFileSync(redirectsFile, "utf8").split("\\n");
                for (const line of lines) {
                  const parts = line.trim().split(/\\s+/);
                  if (parts.length >= 2 && (parts[0] === `/${entry.name}` || parts[0] === `/${entry.name}/`)) {
                    href = parts[1];
                    break;
                  }
                }
              }
            } catch (e) {}

            featurePages.push({
              slug: entry.name,
              title: cleanTitle,
              href: href
            });'''

if code_to_find in c3:
    c3 = c3.replace(code_to_find, code_to_replace)
    c3 = c3.replace('interface FeatureHub {\n  slug: string;\n  title: string;\n}', 'interface FeatureHub {\n  slug: string;\n  title: string;\n  href?: string;\n}')
    c3 = c3.replace('href={`/${hub.slug}`}', 'href={hub.href || `/${hub.slug}`}')
    with open(p3, 'w', encoding='utf-8') as f:
        f.write(c3)
    print('Updated sitemap/page.tsx to resolve redirect links!')
else:
    print('WARNING: code_to_find not found in sitemap/page.tsx')
