import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/shared/utils/useLenis";
import breand from "@/assets/imgs/inter_2.webp";
export const Breand = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP((_, contextSafe) => {
    const header = headerRef.current;
    if (!header || !contextSafe) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(header, { autoAlpha: 0 });

    const reveal = contextSafe(() => {
      const split = SplitText.create(header, {
        type: "lines,words,chars",
        mask: "lines",
      });
      // Folga na máscara para não cortar a perna do "p".
      gsap.set(split.masks, { paddingBottom: "0.2em", marginBottom: "-0.2em" });
      gsap.set(header, { autoAlpha: 1 });
      gsap.from(split.chars, {
        yPercent: 130,
        duration: 0.6,
        ease: "power4.out",
        stagger: 0.018,
        onComplete: () => split.revert(),
      });
    });

    // O StackSection desloca a seção no scroll; o observer usa a posição que aparece na tela.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        reveal();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(header);

    return () => observer.disconnect();
  });

  return (
    <section
      id="breand"
      className="min-h-dvh flex w-full px-5 pb-16 md:px-0"
    >
      <div className="breand__container flex w-full flex-col">
        <div
          ref={headerRef}
          id="breand_header"
          className="text-start split-lines [font-kerning:none] normal-case md:uppercase leading-[0.99] tracking-[-0.04em] text-[clamp(1.75rem,9vw,4rem)] md:text-[clamp(3rem,6.5vw,8rem)] font-BrumeGrotesk-Medium"
        >
          Experience based
          <br />
          on the aroma of coffee
        </div>

        <div className="flex flex-1 justify-center items-center w-full pt-12 md:pt-16">
          <div className="flex flex-col w-full items-center justify-center space-y-8">
            <img className="aspect-6/5 w-full max-w-120 object-cover" src={breand} alt="Make more" />
            <div className="flex flex-col space-y-3 w-full max-w-120">
              <p className="font-BrumeGrotesk-Medium text-start text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] text-foreground">
                We follow the coffee from the start, talking plainly and tasting
                every lot at the table. We work side by side with the people who
                grow it, roast it and serve it, so nothing gets lost on the way
                and the cup turns out better than we hoped.
              </p>
              <br />
              <p className="font-BrumeGrotesk-Medium text-start md:text-justify text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] text-foreground">
                You'll know the house style right away, yet no two coffees come
                out alike. Each one finds its own form in the harvest, the roast
                and the hands behind the counter that day.
              </p>
              <button className="cursor-pointer transition-colors duration-300 border border-primary bg-primary focus-visible:bg-on-primary focus-visible:text-primary mt-8 text-on-primary w-70 max-w-full rounded-3xl p-3 text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] font-BrumeGrotesk-Medium">
                Learn more about our coffee
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
