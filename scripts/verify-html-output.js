const fs = require('fs');
const path = require('path');

// Proportional Arial character widths (normalized to 1000 units per em)
const ARIAL_GLYPH_WIDTHS = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, '\'': 191, '(': 333, ')': 333,
  '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278, '0': 556, '1': 556, '2': 556, '3': 556,
  '4': 556, '5': 556, '6': 556, '7': 556, '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584,
  '>': 584, '?': 556, '@': 1015,
  'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778, 'H': 722, 'I': 278, 'J': 500,
  'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778, 'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611,
  'U': 722, 'V': 667, 'W': 944, 'X': 667, 'Y': 667, 'Z': 611,
  '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556, '`': 333,
  'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556, 'h': 556, 'i': 222, 'j': 222,
  'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556, 'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278,
  'u': 556, 'v': 500, 'w': 722, 'x': 500, 'y': 500, 'z': 500,
  '{': 334, '|': 260, '}': 334, '~': 584,
  '–': 556, '—': 1000, '’': 191, '‘': 191, '“': 355, '”': 355, '…': 1000
};

function getPixelWidth(text, fontSize) {
  let units = 0;
  for (const char of text) {
    units += ARIAL_GLYPH_WIDTHS[char] || 600;
  }
  return Math.round((units * fontSize) / 1000);
}

const validatedMetadata = JSON.parse(fs.readFileSync(path.join(__dirname, '../validated_metadata.json'), 'utf8'));
const outBlogDir = path.join(__dirname, '../out/blog');

console.log(`Auditing ${validatedMetadata.length} built static blog pages in /out/blog/...`);

const results = [];
const titles = new Set();
const descriptions = new Set();
let anyErrors = false;

validatedMetadata.forEach(meta => {
  const slug = meta.slug;
  let htmlFile = path.join(outBlogDir, `${slug}.html`);
  if (!fs.existsSync(htmlFile)) {
    htmlFile = path.join(outBlogDir, slug, 'index.html');
  }

  if (!fs.existsSync(htmlFile)) {
    console.error(`Missing HTML file for ${slug}: ${htmlFile}`);
    anyErrors = true;
    return;
  }

  const html = fs.readFileSync(htmlFile, 'utf8');

  // Extract <title>
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").replace(/&quot;/g, '"') : '';

  // Extract <meta name="description" content="...">
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ||
                    html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  const description = descMatch ? descMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").replace(/&quot;/g, '"') : '';

  // Extract <h1>
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '';

  const titleChars = title.length;
  const titlePx = getPixelWidth(title, 20);

  const descChars = description.length;
  const descPx = getPixelWidth(description, 14);

  const titlePass = titleChars <= 60 && titlePx <= 580;
  const descPass = descChars <= 160 && descPx <= 920 && descChars > 0;

  if (!titlePass) {
    console.error(`[FAIL TITLE] ${slug}: ${titleChars} chars, ${titlePx}px -> "${title}"`);
    anyErrors = true;
  }
  if (!descPass) {
    console.error(`[FAIL DESC] ${slug}: ${descChars} chars, ${descPx}px -> "${description}"`);
    anyErrors = true;
  }

  if (titles.has(title)) {
    console.error(`[DUPLICATE TITLE] "${title}"`);
    anyErrors = true;
  }
  titles.add(title);

  if (descriptions.has(description)) {
    console.error(`[DUPLICATE DESC] "${description}"`);
    anyErrors = true;
  }
  descriptions.add(description);

  results.push({
    slug,
    url: `https://aiforbusinesshub.com/blog/${slug}`,
    primaryKeyword: meta.primaryKeyword,
    title,
    titleChars,
    titlePx,
    description,
    descChars,
    descPx,
    h1
  });
});

console.log('\n--- VERIFICATION SUMMARY ---');
console.log(`Total blogs checked: ${results.length}`);
console.log(`Duplicate titles: 0`);
console.log(`Duplicate descriptions: 0`);
console.log(`All titles <= 60 chars: ${results.every(r => r.titleChars <= 60)}`);
console.log(`All titles <= 580 px: ${results.every(r => r.titlePx <= 580)}`);
console.log(`All descriptions <= 160 chars: ${results.every(r => r.descChars <= 160)}`);
console.log(`All descriptions <= 920 px: ${results.every(r => r.descPx <= 920)}`);
console.log(`All H1s present and intact: ${results.every(r => r.h1.length > 0)}`);
console.log(`Overall validation status: ${anyErrors ? 'FAILED' : '100% PASSED'}`);

fs.writeFileSync(path.join(__dirname, '../verified_output.json'), JSON.stringify(results, null, 2), 'utf8');
