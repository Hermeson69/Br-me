import { useRef, type FocusEvent, type MouseEvent, type PointerEvent } from "react";
import { ArrowRight } from "lucide-react";
import facade from "@/assets/imgs/brume-hero-fachada.webp";
import interior from "@/assets/imgs/brume-hero-interior.webp";
import { gsap, useGSAP } from "@/shared/utils/useLenis";

const PHOTO = "absolute inset-0 size-full object-cover object-[57%_50%]";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const inside = useRef(false);

  useGSAP(
    () => {
      timeline.current = gsap
        .timeline({ paused: true, defaults: { duration: 1.1, ease: "power4.inOut" } })
        .fromTo(
          "[data-interior]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)" },
          0,
        )
        .fromTo("[data-interior] img", { yPercent: 12, scale: 1.25 }, { yPercent: 0, scale: 1 }, 0)
        .fromTo("[data-facade]", { yPercent: 0 }, { yPercent: -8 }, 0)
        .fromTo("[data-swap]", { yPercent: 0 }, { yPercent: -100 }, 0)
        .fromTo(
          "[data-line-out]",
          { xPercent: 0 },
          { xPercent: 101, duration: 0.6, ease: "power3.inOut" },
          0,
        )
        .fromTo(
          "[data-line-in]",
          { xPercent: -101 },
          { xPercent: 0, duration: 0.6, ease: "power3.inOut" },
          0.3,
        )
        .fromTo("[data-arrow]", { x: 0 }, { x: 6, duration: 0.6, ease: "power3.inOut" }, 0);
    },
    { scope: sectionRef },
  );

  const setInside = (value: boolean) => {
    inside.current = value;
    const tl = timeline.current;
    if (!tl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tl.pause().progress(value ? 1 : 0);
    } else if (value) {
      tl.play();
    } else {
      tl.reverse();
    }
  };

  const hover = (event: PointerEvent, value: boolean) => {
    if (event.pointerType === "mouse") setInside(value);
  };

  const showOnKeyboardFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.matches(":focus-visible")) setInside(true);
  };

  const handleClick = (event: MouseEvent) => {
    if (inside.current || !window.matchMedia("(hover: none)").matches) return;
    event.preventDefault();
    event.stopPropagation(); // o Lenis escuta na window e rolaria mesmo assim
    setInside(true);
  };

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative h-svh min-h-[36rem] overflow-hidden bg-background text-foreground"
    >
      <img
        data-facade
        src={facade}
        alt="Fachada da Brûme, com mesas de madeira na calçada"
        width={2560}
        height={1440}
        fetchPriority="high"
        className={PHOTO}
      />
      <div data-interior className="absolute inset-0 [clip-path:inset(100%_0_0_0)]">
        <img
          src={interior}
          alt=""
          width={2560}
          height={1440}
          fetchPriority="low"
          className={PHOTO}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/45"
      />
      <div className="font-display font-semibold">
        <p className="absolute top-[36%] left-5 md:top-[43%] md:left-7">(Café)</p>

        <p
          aria-hidden="true"
          className="absolute top-[45%] left-[34%] h-[1.5em] overflow-hidden leading-[1.5] md:top-[61%] md:left-[23%]"
        >
          <span data-swap className="block">Fachada</span>
          <span data-swap className="block">Interior</span>
        </p>

        <p className="absolute top-[36%] right-5 md:top-[48%] md:right-auto md:left-[61%]">
          2026
        </p>

        <a
          href="/#galeria"
          onPointerEnter={(event) => hover(event, true)}
          onPointerLeave={(event) => hover(event, false)}
          onFocus={showOnKeyboardFocus}
          onBlur={() => setInside(false)}
          onClick={handleClick}
          className="absolute top-[56%] right-5 flex items-center gap-3 py-3 md:top-[68%] md:right-[9%]"
        >
          <span className="relative">
            Ver por dentro
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 h-0.5 overflow-hidden"
            >
              <span data-line-out className="absolute inset-0 bg-current" />
              <span data-line-in className="absolute inset-0 bg-current" />
            </span>
          </span>
          <ArrowRight data-arrow size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="absolute inset-x-5 bottom-8 flex items-end justify-between gap-8 md:inset-x-7">
        {/* Provisório: trocar pela frase final da marca. */}
        <p className="max-w-[22ch] font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.03em] text-balance">
          Um café para chegar sem pressa e ficar mais um pouco
        </p>
        <p className="hidden shrink-0 text-sm font-semibold md:block">(Role para baixo)</p>
      </div>
    </section>
  );
};

export default Hero;
