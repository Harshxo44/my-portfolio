import "../../styles/fight-impact.css";

type Target = "ideas" | "systems" | "contact";
let lastImpact = -Infinity;
let lastBreak = -Infinity;

// Limit impact motion to visible lettering, keeping the layout stationary.
export function impact(source: Element, target: Target, finisher: boolean) {
  const now = performance.now();
  const site = source.closest(".editorial-site");
  if (!site || document.hidden || document.documentElement.classList.contains("reduce-motion") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.querySelector('[role="dialog"], input:focus, textarea:focus, [contenteditable=true]:focus')) return;

  const edge = source.closest(".scroll-runner");
  if (!edge && site.querySelector(".runner-battle")) return;
  if (now-lastImpact < (finisher ? 350 : 540)) return;
  const rect = source.getBoundingClientRect();
  if (rect.bottom < 80 || rect.top > innerHeight) return;
  lastImpact = now;

  const words = Array.from(site.querySelectorAll<HTMLElement>(`[data-fracture="${target}"]`));
  const word = words.find(el => {
    const box = el.getBoundingClientRect();
    return box.top > 72 && box.bottom < innerHeight;
  });
  if (!word || word.classList.contains("fractured")) return;
  if (!finisher) {
    word.animate(
      [{ translate: "0 0" }, { translate: "0 2px" }, { translate: "0 -1px" }, { translate: "0 0" }],
      { duration: 160, easing: "ease-out" },
    );
    return;
  }
  if (now-lastBreak < 1450) return;
  lastBreak = now;
  word.classList.add("fractured");
  window.setTimeout(() => word.classList.remove("fractured"), 1150);
}

// Keep one unbroken text node in the document for selection and screen readers.
// The decorative layers only paint during the hit, preserving the original kerning.
export function ImpactWord({ target, children }: { target: Target; children: string }) {
  return <span className="impact-word" data-fracture={target}>
    <span className="impact-original">{children}</span>
    <span className="impact-pieces" aria-hidden="true">
      {[0,1,2].map(piece => <span key={piece} data-ink={children}/>)}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" fill="none">
        <path d="M35 0L31 10 37 9 32 18 36 19 30 30M32 18l-6 2-3 5-7 1M65 0l4 9-6 6 5 5-6 10M68 20l8-1 4 4 10-2"/>
      </svg>
    </span>
  </span>;
}
