import { useContext } from 'react';
import { ShortcutImages } from '../hooks/useShortcutImages';
import type { Shortcut } from '../lib/shortcuts';

export function ShortcutMark({ item }: { item: Shortcut }) {
  const shortcutImage = useContext(ShortcutImages);
  return (
    <span className="shortcut-mark" aria-hidden="true">
      <img src={shortcutImage(item.url, item.icon)} alt="" draggable={false} />
    </span>
  );
}
