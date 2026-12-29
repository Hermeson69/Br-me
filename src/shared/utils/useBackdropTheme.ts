import { useEffect, useState, type RefObject } from "react";

export type Theme = "light" | "dark";

/** Tema da seção atrás de um elemento fixo, como o header, e se ela é o rodapé. */
export function useBackdropTheme(ref: RefObject<HTMLElement | null>) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;

      const { top, height } = element.getBoundingClientRect();
      const behind = document
        .elementsFromPoint(window.innerWidth / 2, Math.max(1, top + height / 2))
        .find((node) => !element.contains(node) && !node.closest("[data-overlay]"));
      const section = behind?.closest<HTMLElement>("[data-theme]");
      if (!section) return;
      setTheme(section.dataset.theme as Theme);
      setOverFooter(section.tagName === "FOOTER");
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref]);

  return { theme, overFooter };
}
