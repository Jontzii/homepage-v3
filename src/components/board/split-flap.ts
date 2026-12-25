/**
 * Plays the split-flap animation over text that is already in the page. The real text stays in the
 * DOM for assistive technology and search engines. The moving cells are a temporary, aria-hidden
 * layer that is removed at the end.
 */
const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const TICK_MS = 70;

interface Cell {
  element: HTMLElement;
  target: number;
  stopAt: number;
}

function buildLayer(field: HTMLElement, firstStop: number): Cell[] {
  const count = Number(field.style.getPropertyValue('--cells'));
  const text = (field.textContent ?? '').trim().toUpperCase().padEnd(count);
  const layer = document.createElement('span');
  layer.className = 'flap-layer';
  layer.ariaHidden = 'true';

  const cells = Array.from(text, (character, index) => {
    const element = document.createElement('span');
    layer.append(element);
    return {
      element,
      target: Math.max(0, DRUM.indexOf(character)),
      stopAt: Math.round(firstStop + index * 0.5 + Math.random() * 5),
    };
  });

  field.append(layer);
  field.classList.add('is-flapping');
  return cells;
}

function play(board: HTMLElement): void {
  const fields: HTMLElement[] = [];
  const cells: Cell[] = [];

  board.querySelectorAll('tbody tr').forEach((row, rowIndex) => {
    row.querySelectorAll<HTMLElement>('.flaps').forEach((field, columnIndex) => {
      if (field.offsetWidth === 0) return; // A column that is hidden on small screens.
      fields.push(field);
      cells.push(...buildLayer(field, 6 + rowIndex * 5 + columnIndex * 2));
    });
  });

  const start = performance.now();
  let lastTick = -1;

  const frame = (now: number) => {
    const tick = Math.max(0, Math.floor((now - start) / TICK_MS));
    if (tick !== lastTick) {
      lastTick = tick;
      for (const { element, target, stopAt } of cells) {
        const remaining = Math.max(0, stopAt - tick);
        // Every drum turns forward and lands on its letter, like the real thing.
        const position = (target - remaining + DRUM.length * 2) % DRUM.length;
        element.textContent = DRUM.charAt(position);
        element.classList.toggle('is-settled', remaining === 0);
      }
    }
    if (cells.some(({ stopAt }) => tick < stopAt)) {
      requestAnimationFrame(frame);
      return;
    }
    for (const field of fields) {
      field.querySelector('.flap-layer')?.remove();
      field.classList.remove('is-flapping');
    }
  };
  frame(start);
}

export function initBoard(board: HTMLElement): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      play(board);
    },
    { threshold: 0.3 },
  );
  observer.observe(board);
}
