import { useEffect, useRef } from "react";

export function CursorSystem() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dot = cursor.current!;
    const media = matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    function move(event: PointerEvent) {
      const label =
        (event.target as Element)
          .closest("a, button, [data-cursor]")
          ?.getAttribute("data-cursor") || "";
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        dot.style.transform =
          "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
        if (dot.textContent !== label) {
          dot.textContent = label;
          dot.classList.toggle("is-active", Boolean(label));
        }
      });
    }
    function sync() {
      window.removeEventListener("pointermove", move);
      dot.hidden =
        !media.matches ||
        document.documentElement.classList.contains("reduce-motion");
      if (!dot.hidden)
        window.addEventListener("pointermove", move, { passive: true });
    }
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    media.addEventListener("change", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", sync);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div
      ref={cursor}
      className="cursor-system"
      style={{ transform: "translate3d(-100px,-100px,0)" }}
      aria-hidden="true"
    />
  );
}
