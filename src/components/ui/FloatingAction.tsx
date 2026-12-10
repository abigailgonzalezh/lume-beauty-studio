"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const controlSelector = "a[href], button:enabled, input:enabled, select:enabled, textarea:enabled";
const gap = 8;

function findTop(
  left: number,
  top: number,
  width: number,
  height: number,
  controls: DOMRect[]
) {
  for (const control of controls) {
    const sameColumn = left < control.right + gap && left + width > control.left - gap;
    if (sameColumn && top < control.bottom + gap && top + height > control.top - gap) {
      top = control.top - height - gap;
    }
  }
  return top;
}

export function FloatingAction({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const container = containerRef.current;
    const action = container?.querySelector("a");
    const main = document.querySelector("main");
    const header = document.querySelector("header");
    if (!container || !action || !main) return;

    let frame: number | undefined;

    const reposition = () => {
      frame = undefined;

      const bounds = container.getBoundingClientRect();
      const width = action.offsetWidth;
      const height = action.offsetHeight;
      const left = bounds.left + action.offsetLeft;
      const top = bounds.top + action.offsetTop;
      const minTop = (header?.getBoundingClientRect().bottom ?? 0) + gap;
      let x = left;
      let y = top;
      if (top >= minTop) {
        const controls = [...main.querySelectorAll(controlSelector)]
          .map((control) => control.getBoundingClientRect())
          .filter((control) => control.width && control.height &&
            control.bottom > minTop && control.top < top + height + gap)
          .sort((a, b) => b.top - a.top);
        y = findTop(x, top, width, height, controls);
        if (y < minTop) {
          x = bounds.left + (bounds.right - left - width);
          y = findTop(x, top, width, height, controls);
        }
      }

      // Leave very short viewports to the page controls when neither edge has room.
      action.style.visibility = top >= minTop && y < minTop ? "hidden" : "";
      action.style.translate = x === left && y === top ? "" : `${x - left}px ${y - top}px`;
    };

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(reposition);
    }

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(main);
    resizeObserver.observe(action);
    const observer = new MutationObserver(schedule);
    observer.observe(main, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver.disconnect();
      observer.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <div ref={containerRef} className="pointer-events-none sticky bottom-0 z-40 h-0">
      {children}
    </div>
  );
}
