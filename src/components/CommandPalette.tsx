import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from './Icon';

export type Action = { label: string; hint: string; run: () => void };

export function CommandPalette({ open, actions, onClose }: { open: boolean; actions: Action[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [open]);

  useEffect(() => {
    dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = actions.filter((a) => words.every((w) => `${a.label} ${a.hint}`.toLowerCase().includes(w)));

  function choose(action?: Action) {
    if (!action) return;
    // Close first: a modal dialog gives focus back on close, which would undo a scroll.
    dialog.current?.close();
    action.run();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (found.length) setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(found[active]);
    }
  }

  return (
    <dialog ref={dialog} className="palette" aria-label="Quick actions" onClose={onClose} onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}>
      <div className="palette-body">
        <div className="palette-search">
          <Icon name="search" />
          <input
            type="text" value={query} placeholder="Where to?" autoFocus
            role="combobox" aria-expanded="true" aria-controls="palette-list" aria-label="Search actions"
            aria-activedescendant={found[active] ? `palette-${active}` : undefined}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onKeyDown}
          />
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <ul id="palette-list" role="listbox" aria-label="Actions">
          {found.map((a, i) => (
            <li key={a.label} id={`palette-${i}`} role="option" aria-selected={i === active} onPointerMove={() => setActive(i)} onClick={() => choose(a)}>
              <span>{a.label}</span><small>{a.hint}</small>
            </li>
          ))}
        </ul>
        {found.length === 0 && <p>Nothing matches “{query}”.</p>}
      </div>
    </dialog>
  );
}
