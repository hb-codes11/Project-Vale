import { shortcutImage } from '../lib/brands';
import type { Shortcut } from '../lib/shortcuts';

export function ShortcutMark({ item }: { item: Shortcut }) {
  return (
    <span className="shortcut-mark" aria-hidden="true">
      <img src={shortcutImage(item.url, item.icon)} alt="" draggable={false} />
    </span>
  );
}
