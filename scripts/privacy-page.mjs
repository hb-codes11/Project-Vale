import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

// PRIVACY.md uses headings, paragraphs, inline code and HTTPS links.
const article = readFileSync('PRIVACY.md', 'utf8').trim().split(/\n\n+/).map(block => {
  const tag = block.startsWith('# ') ? 'h1' : block.startsWith('## ') ? 'h2' : 'p';
  const body = block.replace(/^##? /, '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^"\s)]+)\)/g, '<a href="$2">$1</a>');
  return '<' + tag + '>' + body + '</' + tag + '>';
}).join('\n');
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vale · Privacy policy</title>
<link rel="icon" href="vale.svg">
<link rel="stylesheet" href="site.css">
</head>
<body>
<header><a class="brand" href="./"><img src="vale.svg" alt="">Vale</a><a href="./#support">Support</a></header>
<main><article>
${article}
</article></main>
<footer><a href="./">Back to Vale</a></footer>
</body>
</html>
`;
if (process.argv.includes('--check')) {
  assert.equal(readFileSync('docs/privacy.html', 'utf8'), page, 'Run node scripts/privacy-page.mjs after editing PRIVACY.md');
} else writeFileSync('docs/privacy.html', page);
