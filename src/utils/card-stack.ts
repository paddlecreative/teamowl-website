interface CardStackOptions {
  /** Runs when the front card changes. `step` is 1 for next and -1 for previous. */
  onChange: (current: number, previous: number, step: 1 | -1) => void;
  /** Text announced to screen readers for the current card. */
  announce: (current: number) => string;
}

const SWIPE_DISTANCE = 40;

/** Wires a stack of cards to its arrows, counter, swipes and arrow keys. */
export function cardStack(
  root: HTMLElement,
  total: number,
  { onChange, announce }: CardStackOptions,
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

  let startX = 0;
  let startY = 0;
  stage?.addEventListener(
    "touchstart",
    (event) => {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    },
    { passive: true },
  );
  stage?.addEventListener(
    "touchend",
    (event) => {
      const x = event.changedTouches[0].clientX - startX;
      const y = event.changedTouches[0].clientY - startY;
      if (Math.abs(x) > SWIPE_DISTANCE && Math.abs(x) > Math.abs(y)) {
        go(x < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );

  return { go };
}
