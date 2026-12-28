interface CardStackOptions {
  /** Runs when the front card changes. `step` is 1 for next and -1 for previous. */
  onChange: (current: number, previous: number, step: 1 | -1) => void;
  /** Text announced to screen readers for the current card. */
  announce: (current: number) => string;
  /**
   * Makes the stack draggable. A mouse drags up and down. A finger swipes
   * sideways, because up and down has to keep scrolling the page. Runs on each
   * move with the pixels dragged, negative for up or left.
   */
  onDrag?: (current: number, distance: number, sideways: boolean) => void;
  /** Makes a mouse drag sideways too, for when the cards move that way. */
  sideways?: () => boolean;
  /** Whether letting go of a drag may move this way. Always, if omitted. */
  canGo?: (current: number, step: 1 | -1) => boolean;
}

const DRAG_START = 6;
const SWIPE_DISTANCE = 40;
/** Pixels per millisecond. */
const FLICK_SPEED = 0.4;

/** Wires a stack of cards to its arrows, counter, swipes and arrow keys. */
export function cardStack(
  root: HTMLElement,
  total: number,
  { onChange, announce, onDrag, canGo, sideways: across }: CardStackOptions,
) {
  const count = root.querySelector<HTMLElement>("[data-stack-count]");
  const status = root.querySelector<HTMLElement>("[data-stack-status]");
  const stage = root.querySelector<HTMLElement>("[data-stack-stage]");
  const pad = (value: number) => String(value).padStart(2, "0");
  let current = 0;

  const go = (step: 1 | -1) => {
    const previous = current;
    current = (current + step + total) % total;
    if (count) count.textContent = `${pad(current + 1)} / ${pad(total)}`;
    if (status) status.textContent = announce(current);
    onChange(current, previous, step);
  };

  root
    .querySelector("[data-stack-next]")
    ?.addEventListener("click", () => go(1));
  root
    .querySelector("[data-stack-previous]")
    ?.addEventListener("click", () => go(-1));

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") go(1);
    else if (event.key === "ArrowLeft") go(-1);
    else return;
    event.preventDefault();
  });

  if (stage) drag(stage);

  function drag(area: HTMLElement) {
    let pointer: number | null = null;
    let dragging = false;
    let sideways = true;
    let startX = 0;
    let startY = 0;
    let distance = 0;
    let lastDistance = 0;
    let lastTime = 0;
    let speed = 0;

    area.addEventListener("pointerdown", (event) => {
      if (pointer !== null || !event.isPrimary || event.button !== 0) return;
      if (!onDrag && event.pointerType === "mouse") return;
      pointer = event.pointerId;
      sideways = event.pointerType !== "mouse" || (across?.() ?? false);
      startX = event.clientX;
      startY = event.clientY;
      lastTime = event.timeStamp;
      distance = lastDistance = speed = 0;
    });

    window.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointer) return;
      const x = event.clientX - startX;
      const y = event.clientY - startY;
      distance = sideways ? x : y;
      if (!dragging) {
        const other = Math.abs(sideways ? y : x);
        if (Math.abs(distance) < DRAG_START || Math.abs(distance) < other) {
          return;
        }
        dragging = true;
        area.setPointerCapture(event.pointerId);
        area.classList.add("dragging");
      }
      const elapsed = event.timeStamp - lastTime;
      if (elapsed > 0) speed = (distance - lastDistance) / elapsed;
      lastDistance = distance;
      lastTime = event.timeStamp;
      onDrag?.(current, distance, sideways);
    });

    const end = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      pointer = null;
      if (!dragging) return;
      dragging = false;
      area.classList.remove("dragging");
      // Lets the browser register the transitions again before the card settles.
      void area.offsetWidth;

      // The click that ends a drag should not follow a link or turn a card.
      const swallow = (click: Event) => {
        click.preventDefault();
        click.stopPropagation();
      };
      area.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => area.removeEventListener("click", swallow, true));

      const step = distance < 0 ? 1 : -1;
      const flicked =
        event.timeStamp - lastTime < 100 &&
        Math.abs(speed) > FLICK_SPEED &&
        speed < 0 === distance < 0;
      const size = sideways ? area.offsetWidth : area.offsetHeight;
      const far = Math.abs(distance) > (onDrag ? size * 0.2 : SWIPE_DISTANCE);
      const moves =
        event.type === "pointerup" &&
        (flicked || far) &&
        (canGo?.(current, step) ?? true);
      if (moves) go(step);
      else onDrag?.(current, 0, sideways);
    };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);

    // Stops the browser picking up links and images as its own drag.
    if (onDrag) {
      area.addEventListener("dragstart", (event) => event.preventDefault());
    }
  }

  return { go };
}
