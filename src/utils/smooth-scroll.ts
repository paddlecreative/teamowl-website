import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Eases mouse wheel, trackpad and anchor link scrolling for the whole page.
 * Touch keeps the phone's own scrolling. Off for reduced motion.
 */
export function smoothScroll() {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let lenis: Lenis | undefined;

  const apply = () => {
    lenis?.destroy();
    lenis = still.matches
      ? undefined
      : new Lenis({
          autoRaf: true,
          anchors: true,
          // Lets menus and pop-ups with their own scrollbar scroll normally.
          allowNestedScroll: true,
        });
  };

  apply();
  still.addEventListener("change", apply);
}
