const fs = require('fs');
const path = require('path');

const initial = JSON.parse(fs.readFileSync(path.join(__dirname, '../audit_initial.json'), 'utf8'));
const verified = JSON.parse(fs.readFileSync(path.join(__dirname, '../verified_output.json'), 'utf8'));

const initialMap = new Map();
initial.forEach(item => initialMap.set(item.slug, item));

let markdownTable = '| Blog URL | Primary Keyword | Old Title | New Title | Title Characters | Title Pixels | New Meta Description | Description Characters | Description Pixels | Status |\n';
markdownTable += '|---|---|---|---|---:|---:|---|---:|---:|---|\n';

verified.forEach(item => {
  const old = initialMap.get(item.slug) || {};
  const status = 'Optimized & Verified';
  // Escape pipes if any
  const cleanOldTitle = (old.title || '').replace(/\|/g, '\\|');
  const cleanNewTitle = (item.title || '').replace(/\|/g, '\\|');
  const cleanDesc = (item.description || '').replace(/\|/g, '\\|');
  
  markdownTable += `| \`${item.url}\` | ${item.primaryKeyword} | ${cleanOldTitle} | ${cleanNewTitle} | ${item.titleChars} | ${item.titlePx}px | ${cleanDesc} | ${item.descChars} | ${item.descPx}px | ${status} |\n`;
});

fs.writeFileSync(path.join(__dirname, '../final_report_table.md'), markdownTable, 'utf8');
console.log('Report table generated successfully.');
