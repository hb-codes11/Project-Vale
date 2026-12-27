import { browser } from 'wxt/browser';

export async function searchWeb(query: string) {
  const text = query.trim();
  if (text) await browser.search.query({ text, disposition: 'CURRENT_TAB' });
}
