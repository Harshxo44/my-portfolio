import { useEffect, type RefObject } from "react";

// Coordinates in the 960 × 1280 mirror photograph. The second contour
// leaves the space between the raised arm and the collar transparent.
export const silhouette = `
M394 414 L379 397 Q375 403 362 398 Q348 390 347 365
Q328 358 341 342 L349 337 Q347 329 365 312
Q375 288 390 293 Q400 282 415 290 Q446 290 453 320
L458 325 L483 332 Q490 324 504 331 L539 341 Q555 334 572 351
L598 356 Q603 358 599 367 Q598 404 591 407 L581 412
L562 439 L551 465 Q538 481 539 489 L556 529 L574 587
Q579 597 577 613 L534 646 L540 668 L535 671
Q549 718 554 768 L569 841 Q574 881 579 917
Q588 976 585 1034 L589 1086 Q589 1094 569 1102
L566 1126 Q562 1146 539 1150 Q516 1154 515 1138
L512 1110 Q492 1098 494 1081 L490 1043
Q479 1025 479 994 L475 900 L462 816 L453 774
L454 847 Q448 899 458 952 Q468 1061 458 1091
Q453 1101 431 1105 Q411 1138 379 1137 Q358 1132 388 1090
Q364 1082 360 1051 L347 1004 Q344 954 349 840
Q353 778 366 703 L364 688 L366 678 Q361 644 364 592
L350 599 Q317 597 303 570 Q296 554 307 534 L315 519
L326 501 L333 483 L339 466 L356 438 Q358 424 370 424
Q370 412 380 414 Z
M470 359 Q477 353 491 364 L508 384 L503 395
Q496 378 480 379 Z`;

export function useStage(stage: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = stage.current!;
    let visible = true;
    const sync = () =>
      el.toggleAttribute("data-paused", !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [stage]);
}
export function ShoulderCat() {
  return (
    <svg
      className="shoulder-cat"
      viewBox="0 0 100 86"
      aria-hidden="true"
      fill="#f4e5c8"
      stroke="#282123"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M47 51Q69 34 85 57Q104 55 93 36Q119 62 81 75L42 73Z" />
      <path d="M16 45L12 15 29 26Q40 22 51 25L65 12 64 44Q75 77 39 73Q2 75 16 45Z" />
      <path fill="#d18b62" d="M17 27L23 31 18 34ZM59 25L55 31 59 32Z" />
      <path
        d="M20 50q6 5 12 0m13 0q5 5 12 0M35 55l4 3 4-3M11 53L2 50M13 57L3 61"
        fill="none"
      />
      <g className="kitty-eyes" fill="#261f21">
        <circle cx="26" cy="49" r="3" />
        <circle cx="51" cy="49" r="3" />
      </g>
      <ellipse cx="29" cy="71" rx="10" ry="7" />
      <ellipse cx="53" cy="71" rx="10" ry="7" />
    </svg>
  );
}
