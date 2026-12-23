interface CardStackOptions {
  /** Runs when the front card changes. `step` is 1 for next and -1 for previous. */
  onChange: (current: number, previous: number, step: 1 | -1) => void;
  /** Text announced to screen readers for the current card. */
  announce: (current: number) => string;
  /**
   * Makes the stack draggable by mouse as well as touch. Runs on each move with
   * the distance dragged in pixels, negative to the left.
   */
  onDrag?: (current: number, distance: number) => void;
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
  { onChange, announce, onDrag, canGo }: CardStackOptions,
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
    let startX = 0;
    let startY = 0;
    let distance = 0;
    let lastX = 0;
    let lastTime = 0;
    let speed = 0;

    area.addEventListener("pointerdown", (event) => {
      if (pointer !== null || !event.isPrimary || event.button !== 0) return;
      if (!onDrag && event.pointerType === "mouse") return;
      pointer = event.pointerId;
      startX = lastX = event.clientX;
      startY = event.clientY;
      lastTime = event.timeStamp;
      distance = speed = 0;
    });

    window.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointer) return;
      distance = event.clientX - startX;
      if (!dragging) {
        const down = Math.abs(event.clientY - startY);
        if (Math.abs(distance) < DRAG_START || Math.abs(distance) < down) {
          return;
        }
        dragging = true;
        area.setPointerCapture(event.pointerId);
        area.classList.add("dragging");
      }
      const elapsed = event.timeStamp - lastTime;
      if (elapsed > 0) speed = (event.clientX - lastX) / elapsed;
      lastX = event.clientX;
      lastTime = event.timeStamp;
      onDrag?.(current, distance);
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
      const far =
        Math.abs(distance) > (onDrag ? area.offsetWidth * 0.2 : SWIPE_DISTANCE);
      const moves =
        event.type === "pointerup" &&
        (flicked || far) &&
        (canGo?.(current, step) ?? true);
      if (moves) go(step);
      else onDrag?.(current, 0);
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
