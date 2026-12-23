import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "@/shared/components/logo";
import { getRoute } from "@/shared/data/routes";
import { pageReady, withLimit } from "@/shared/utils/pageReady";
import { getLenis, gsap, ScrollTrigger, useGSAP } from "@/shared/utils/useLenis";

const COLUMNS = 6;

const play = (timeline: gsap.core.Timeline) =>
  new Promise<void>((resolve) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) timeline.timeScale(100);
    timeline.eventCallback("onComplete", () => resolve());
  });

const RouteTransition = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const scope = useRef<HTMLDivElement>(null);
  const onArrive = useRef<(() => void) | null>(null);

  useEffect(() => {
    onArrive.current?.();
    onArrive.current = null;
  }, [pathname]);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const columns = q("[data-column]");
      const info = q("[data-info]");
      const [label] = q("[data-label]");
      const [percent] = q("[data-percent]");
      const counter = { value: 1 };
      const render = () => {
        percent.textContent = `${Math.round(counter.value)}%`;
      };
      let busy = false;

      const go = async (url: URL) => {
        busy = true;
        const route = getRoute(url.pathname);
        const loading = route.load().then(
          () => true,
          () => false,
        );
        getLenis()?.stop();
        label.textContent = route.label;
        counter.value = 1;
        render();
        gsap.set(root, { autoAlpha: 1 });

        await play(
          gsap
            .timeline()
            .set(columns, { transformOrigin: "50% 100%" })
            .fromTo(
              columns,
              { scaleY: 0 },
              { scaleY: 1, duration: 0.7, ease: "power4.inOut", stagger: 0.09 },
            )
            .fromTo(
              info,
              { yPercent: 110 },
              { yPercent: 0, duration: 0.6, ease: "power3.out" },
              "-=0.3",
            )
            .to(counter, { value: 70, duration: 0.8, ease: "power2.out", onUpdate: render }, "<"),
        );

        if (!(await loading)) {
          window.location.assign(url);
          return;
        }

        const arrived = new Promise<void>((resolve) => {
          onArrive.current = resolve;
        });
        navigate(url.pathname + url.search + url.hash);
        await withLimit(arrived, 3000);
        await withLimit(pageReady(), 6000);

        ScrollTrigger.refresh();
        const target = document.getElementById(url.hash.slice(1));
        getLenis()?.resize();
        getLenis()?.scrollTo(target ?? 0, { immediate: true, force: true });

        await play(
          gsap
            .timeline()
            .to(counter, { value: 100, duration: 0.5, ease: "power2.inOut", onUpdate: render })
            .to(info, { yPercent: -110, duration: 0.5, ease: "power3.in" }, "+=0.1")
            .set(columns, { transformOrigin: "50% 0%" })
            .to(columns, { scaleY: 0, duration: 0.7, ease: "power4.inOut", stagger: 0.09 }),
        );

        gsap.set(root, { autoAlpha: 0 });
        getLenis()?.start();
        busy = false;
      };

      const handleClick = (event: MouseEvent) => {
        const link = (event.target as Element).closest?.("a");
        if (!link?.href || link.target === "_blank" || link.hasAttribute("download")) return;
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const url = new URL(link.href);
        if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
        event.preventDefault();
        if (!busy) go(url);
      };

      document.addEventListener("click", handleClick, true);
      return () => document.removeEventListener("click", handleClick, true);
    },
    { scope },
  );

  return (
    <div
      ref={scope}
      data-overlay
      data-theme="dark"
      className="invisible fixed inset-0 z-[90] text-foreground"
    >
      <div aria-hidden="true" className="absolute inset-0 flex">
        {Array.from({ length: COLUMNS }, (_, index) => (
          <span key={index} data-column className="-mr-px h-full flex-1 bg-curtain" />
        ))}
      </div>

      <div className="absolute inset-x-5 bottom-8 flex items-end justify-between md:inset-x-7">
        <div className="overflow-hidden">
          <div data-info>
            <Logo className="w-28 md:w-44" />
          </div>
        </div>
        <div className="overflow-hidden">
          <p
            data-info
            className="flex items-center font-display text-lg leading-none font-medium tabular-nums md:text-xl"
          >
            <span data-label className="pb-[0.7em]" />
            <span aria-hidden="true" className="mx-1 text-[2.2em] font-light">
              /
            </span>
            <span data-percent className="pt-[0.7em]" />
          </p>
        </div>
      </div>
    </div>
  );
};

export default RouteTransition;
