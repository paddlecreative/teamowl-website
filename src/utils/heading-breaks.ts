/**
 * Two part headings put each part on its own line. When a part is too long for
 * one line, that leaves a stray word next to a big gap, because browsers don't
 * even out the lines of a heading with a fixed break in it.
 *
 * This makes each part its own block, so its lines even out. If either part
 * still needs more than one line, the two run on together instead. Two full
 * sentences stay apart, so one never starts mid line.
 */
export function headingBreaks() {
  const headings = [
    ...document.querySelectorAll<HTMLElement>(".heading-accent"),
  ].flatMap((heading) => {
    const lineBreak = heading.querySelector("br");
    const parent = lineBreak?.parentElement;
    if (!lineBreak || !parent) return [];

    const parts = [document.createRange(), document.createRange()];
    parts[0].setStart(parent, 0);
    parts[0].setEndBefore(lineBreak);
    parts[1].setStartAfter(lineBreak);
    parts[1].setEnd(parent, parent.childNodes.length);
    const spans = parts.map((range) => {
      const span = document.createElement("span");
      span.className = "heading_part";
      span.append(range.extractContents());
      return span;
    });
    parent.replaceChildren(spans[0], " ", spans[1]);

    const sentence = /[.?!]$/.test(spans[0].textContent.trim());
    return sentence ? [] : [{ heading, spans }];
  });

  const update = () => {
    headings.forEach(({ heading }) => heading.classList.remove("is-flowing"));
    const flowing = headings.map(({ heading, spans }) => {
      const line = parseFloat(getComputedStyle(heading).lineHeight);
      return spans.some((span) => span.offsetHeight > line * 1.6);
    });
    headings.forEach(({ heading }, index) =>
      heading.classList.toggle("is-flowing", flowing[index]),
    );
  };

  let width = window.innerWidth;
  update();
  void document.fonts.ready.then(update);
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    update();
  });
}
