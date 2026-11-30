const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const metadataList = JSON.parse(fs.readFileSync(path.join(__dirname, '../validated_metadata.json'), 'utf8'));
const articlesDir = path.join(__dirname, '../src/content/articles');

console.log(`Found ${metadataList.length} articles to update in validated_metadata.json`);

metadataList.forEach(item => {
  const filePath = path.join(articlesDir, `${item.slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    console.error(`File NOT found: ${filePath}`);
    return;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  
  // Verify frontmatter boundaries
  if (!raw.startsWith('---')) {
    console.error(`File does not start with ---: ${filePath}`);
    return;
  }

  const secondSepIndex = raw.indexOf('\n---', 3);
  if (secondSepIndex === -1) {
    console.error(`Could not find closing --- in: ${filePath}`);
    return;
  }

  let frontmatter = raw.substring(4, secondSepIndex);
  const body = raw.substring(secondSepIndex); // includes \n--- and the rest of the file

  // Update or insert metaTitle
  if (/^metaTitle:\s*.*$/m.test(frontmatter)) {
    frontmatter = frontmatter.replace(/^metaTitle:\s*.*$/m, `metaTitle: ${JSON.stringify(item.metaTitle)}`);
  } else if (/^title:\s*.*$/m.test(frontmatter)) {
    frontmatter = frontmatter.replace(/^title:\s*.*$/m, (match) => `${match}\nmetaTitle: ${JSON.stringify(item.metaTitle)}`);
  } else {
    frontmatter = `metaTitle: ${JSON.stringify(item.metaTitle)}\n` + frontmatter;
  }

  // Update or insert metaDescription
  if (/^metaDescription:\s*.*$/m.test(frontmatter)) {
    frontmatter = frontmatter.replace(/^metaDescription:\s*.*$/m, `metaDescription: ${JSON.stringify(item.metaDescription)}`);
  } else if (/^metaTitle:\s*.*$/m.test(frontmatter)) {
    frontmatter = frontmatter.replace(/^metaTitle:\s*.*$/m, (match) => `${match}\nmetaDescription: ${JSON.stringify(item.metaDescription)}`);
  } else {
    frontmatter = `metaDescription: ${JSON.stringify(item.metaDescription)}\n` + frontmatter;
  }

  // Update description to match metaDescription (fixes missing descriptions and corrupted descriptions)
  if (/^description:\s*.*$/m.test(frontmatter)) {
    frontmatter = frontmatter.replace(/^description:\s*.*$/m, `description: ${JSON.stringify(item.metaDescription)}`);
  }

  const newContent = `---\n${frontmatter}${body}`;

  // Validate that gray-matter parses it properly
  try {
    const parsed = matter(newContent);
    if (parsed.data.metaTitle !== item.metaTitle) {
      throw new Error(`metaTitle mismatch in ${item.slug}: expected "${item.metaTitle}", got "${parsed.data.metaTitle}"`);
    }
    if (parsed.data.metaDescription !== item.metaDescription) {
      throw new Error(`metaDescription mismatch in ${item.slug}: expected "${item.metaDescription}", got "${parsed.data.metaDescription}"`);
    }
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`[OK] Updated ${item.slug}.mdx`);
  } catch (err) {
    console.error(`[ERROR] Parsing failed for ${item.slug}:`, err.message);
  }
});

console.log('All updates complete.');
