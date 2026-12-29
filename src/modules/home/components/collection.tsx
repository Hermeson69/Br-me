import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/shared/utils/useLenis";
import counter from "@/assets/imgs/galery/brume-balcao-1000.webp";
import stools from "@/assets/imgs/galery/brume-banquetas-1000.webp";
import espresso from "@/assets/imgs/galery/brume-espresso-1000.webp";
import espressoLarge from "@/assets/imgs/galery/brume-espresso.webp";
import lamps from "@/assets/imgs/galery/brume-lampadas-1000.webp";
import lampsLarge from "@/assets/imgs/galery/brume-lampadas.webp";
import sign from "@/assets/imgs/galery/brume-letreiro-1000.webp";
import tables from "@/assets/imgs/galery/brume-mesas-1000.webp";

type Photo = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption: string;
  hoverCaption: string;
  height: number;
  drift: number;
  place: string;
};

const PHOTOS: Photo[] = [
  {
    src: espresso,
    srcSet: `${espresso} 1000w, ${espressoLarge} 2400w`,
    sizes: "(min-width: 48rem) 58vw, 100vw",
    alt: "Espresso em xícara preta sobre mesa de madeira",
    caption: "Espresso",
    hoverCaption: "Short and intense",
    height: 667,
    drift: 30,
    place: "col-span-6 md:col-span-7 md:col-start-6 md:row-start-1",
  },
  {
    src: counter,
    alt: "Banquetas alinhadas ao longo do balcão",
    caption: "The counter",
    hoverCaption: "Pull up a stool",
    height: 1250,
    drift: 70,
    place: "col-span-3 md:col-start-1 md:row-start-1 md:mt-[22vw]",
  },
  {
    src: lamps,
    srcSet: `${lamps} 1000w, ${lampsLarge} 1600w`,
    sizes: "(min-width: 48rem) 33vw, 50vw",
    alt: "Lâmpadas de filamento suspensas sobre o salão",
    caption: "The lights",
    hoverCaption: "Low and warm",
    height: 1250,
    drift: 50,
    place: "col-span-3 mt-20 md:col-span-4 md:col-start-8 md:row-start-2 md:mt-0",
  },
  {
    src: sign,
    alt: "Letreiro da Brûme na fachada",
    caption: "The sign",
    hoverCaption: "Look up, you're here",
    height: 563,
    drift: 30,
    place: "col-span-5 col-start-2 md:col-span-5 md:col-start-2 md:row-start-2 md:mt-[14vw]",
  },
  {
    src: stools,
    alt: "Três banquetas de madeira diante do balcão escuro",
    caption: "The stools",
    hoverCaption: "Stay a little longer",
    height: 562,
    drift: 60,
    place: "col-span-4 md:col-start-1 md:row-start-3 md:mt-[18vw]",
  },
  {
    src: tables,
    alt: "Mesas de madeira na calçada da Brûme",
    caption: "The sidewalk",
    hoverCaption: "Coffee in the open air",
    height: 563,
    drift: 30,
    place: "col-span-6 md:col-span-7 md:col-start-6 md:row-start-3",
  },
];

export const Collection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const title = SplitText.create("[data-title-line]", { type: "lines,chars", mask: "lines" });
        gsap.set(title.masks, { paddingBottom: "0.2em", marginBottom: "-0.2em" });
        gsap.from(title.chars, {
          yPercent: 130,
          duration: 0.6,
          ease: "power4.out",
          stagger: 0.018,
          scrollTrigger: { trigger: "[data-title]", start: "top 85%", once: true },
          onComplete: () => title.revert(),
        });

        for (const figure of gsap.utils.toArray<HTMLElement>("[data-photo]")) {
          const photo = gsap.utils.selector(figure);
          const drift = () => Number(figure.dataset.photo) * (window.innerWidth < 768 ? 0.3 : 1);

          gsap
            .timeline({
              defaults: { duration: 1.4, ease: "power4.inOut" },
              scrollTrigger: { trigger: figure, start: "top 85%", once: true },
            })
            .fromTo(
              photo("[data-frame]"),
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)" },
              0,
            )
            .from(photo("img"), { scale: 1.25 }, 0)
            .from(
              photo("[data-caption]"),
              { yPercent: 110, duration: 0.9, ease: "power4.out" },
              0.9,
            );

          gsap.fromTo(
            photo("[data-drift]"),
            { y: drift },
            {
              y: () => -drift(),
              ease: "none",
              scrollTrigger: {
                trigger: figure,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const listeners = new AbortController();
      const { signal } = listeners;

      for (const figure of gsap.utils.toArray<HTMLElement>("[data-photo]")) {
        const photo = gsap.utils.selector(figure);
        const frame = photo("[data-frame]")[0] as HTMLElement;
        const current = SplitText.create(photo("[data-caption-out]"), { type: "chars" });
        const next = SplitText.create(photo("[data-caption-in]"), { type: "chars" });

        gsap.set(next.elements, { autoAlpha: 1 });
        const swap = gsap
          .timeline({ paused: true, defaults: { duration: 0.6, ease: "power4.inOut", stagger: 0.018 } })
          .to(current.chars, { yPercent: -110 }, 0)
          .fromTo(next.chars, { yPercent: 110 }, { yPercent: 0 }, 0.08);

        let active = false;
        const show = (value: boolean) => {
          active = value;
          if (reduced.matches) swap.pause().progress(value ? 1 : 0);
          else if (value) swap.play();
          else swap.reverse();
        };

        frame.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && show(true), { signal });
        frame.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && show(false), { signal });
        frame.addEventListener(
          "click",
          () => window.matchMedia("(hover: none)").matches && show(!active),
          { signal },
        );
      }

      return () => listeners.abort();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="colecao"
      data-theme="light"
      className="overflow-x-clip bg-background px-5 pt-28 pb-28 text-foreground md:px-7 md:pt-40 md:pb-48"
    >
      <h2
        data-title
        className="grid w-max grid-cols-[auto_auto] whitespace-nowrap [font-kerning:none] normal-case md:uppercase leading-[0.99] tracking-[-0.04em] text-[clamp(1.75rem,9vw,4rem)] md:text-[clamp(3rem,6.5vw,8rem)] font-normal font-BrumeGrotesk-Medium"
      >
        <span data-title-line className="col-start-1 row-start-1">
          Moments
        </span>{" "}
        <span data-title-line className="col-start-2 row-start-2">
          by the cup
        </span>
      </h2>

      <div className="mt-16 grid grid-cols-6 items-start gap-x-4 gap-y-14 md:mt-28 md:grid-cols-12 md:gap-x-7 md:gap-y-[6vw]">
        {PHOTOS.map(({ src, srcSet, sizes, alt, caption, hoverCaption, height, drift, place }) => (
          <figure key={src} data-photo={drift} className={place}>
            <div data-drift>
              <div data-frame className="overflow-hidden hover:cursor-pointer">
                <img
                  src={src}
                  srcSet={srcSet}
                  sizes={sizes}
                  alt={alt}
                  width={1000}
                  height={height}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 overflow-hidden font-BrumeGrotesk-Medium text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-[1.5] tracking-[-0.02em] whitespace-nowrap [font-kerning:none]">
                <div data-caption className="relative">
                  <span data-caption-out className="block">
                    {caption}
                  </span>
                  <span data-caption-in aria-hidden="true" className="invisible absolute inset-0">
                    {hoverCaption}
                  </span>
                </div>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
};
