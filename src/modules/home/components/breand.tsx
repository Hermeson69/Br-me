import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/shared/utils/useLenis";
import RollText from "@/shared/components/ui/rollText";
import breand from "@/assets/imgs/inter_2.webp";
import cherries from "@/assets/imgs/florada/brume-botanica-carregado.webp";
import blossom from "@/assets/imgs/florada/brume-botanica-florada.webp";

// Três cópias do ramo na mesma célula, abertas em leque a partir da ponta do galho.
const FAN = "pointer-events-none absolute grid w-(--w) *:col-start-1 *:row-start-1 *:h-auto *:w-full";

// Graus entre os ramos: abrem de GAP até MAX_GAP conforme o scroll desce.
const GAP = 7.5;
const MAX_GAP = 15;
const SIDES = [-1, 1, 0];

export const Breand = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const distance = () => (window.innerWidth < 768 ? 40 : 200);

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .to("[data-branch=right]", { y: distance }, 0)
        .to("[data-branch=left]", { y: () => -distance() }, 0)
        .to("[data-side='-1']", { rotation: `-=${MAX_GAP - GAP}` }, 0)
        .to("[data-side='1']", { rotation: `+=${MAX_GAP - GAP}` }, 0);
    },
    { scope: sectionRef },
  );

  useGSAP(
    (_, contextSafe) => {
      const header = headerRef.current;
      if (!header || !contextSafe) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const paragraphs = gsap.utils.toArray<HTMLElement>("[data-lines]");
      gsap.set([header, ...paragraphs], { autoAlpha: 0 });

      const revealHeader = () => {
        const split = SplitText.create(header, { type: "lines,words,chars", mask: "lines" });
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
      };

      const revealLines = (paragraph: HTMLElement) => {
        const split = SplitText.create(paragraph, { type: "lines", mask: "lines" });
        // Cada linha vira um bloco, e o justificado ignora a última linha de um bloco.
        if (getComputedStyle(paragraph).textAlign === "justify") {
          gsap.set(split.lines.slice(0, -1), { textAlignLast: "justify" });
        }
        gsap.set(paragraph, { autoAlpha: 1 });
        gsap.from(split.lines, {
          yPercent: 100,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
          onComplete: () => split.revert(),
        });
      };

      const reveal = contextSafe((element: HTMLElement) =>
        element === header ? revealHeader() : revealLines(element),
      );

      // O StackSection desloca a seção no scroll; o observer usa a posição que aparece na tela.
      const observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            reveal(target as HTMLElement);
          }
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      for (const element of [header, ...paragraphs]) observer.observe(element);

      return () => observer.disconnect();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="breand"
      className="relative min-h-dvh flex w-full px-5 pb-16 md:px-0"
    >
      <div
        data-branch="left"
        className={`${FAN} [--w:8rem] top-36 left-[calc(var(--w)*-0.1)] md:[--w:min(46vw-14.75rem,18.75rem)] md:top-auto md:bottom-[8%] md:left-[calc(var(--w)*-0.1-1.75rem)]`}
      >
        {SIDES.map((side) => (
          <img
            key={side}
            data-side={side}
            src={cherries}
            alt=""
            width={1032}
            height={1500}
            loading="lazy"
            className="origin-[0%_4%]"
            style={{ rotate: `${side * GAP}deg` }}
          />
        ))}
      </div>
      <div
        data-branch="right"
        className={`${FAN} [--w:6rem] right-[calc(var(--w)*-0.3)] bottom-10 max-md:-z-10 md:[--w:min(38vw-12.25rem,15.75rem)] md:top-[36%] md:right-[calc(var(--w)*-0.3-1.75rem)] md:bottom-auto`}
      >
        {SIDES.map((side) => (
          <img
            key={side}
            data-side={side}
            src={blossom}
            alt=""
            width={778}
            height={1500}
            loading="lazy"
            className="origin-[72%_97%]"
            style={{ rotate: `${side * GAP - 15}deg` }}
          />
        ))}
      </div>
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
              <p data-lines className="font-BrumeGrotesk-Medium text-start text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] text-foreground">
                We follow the coffee from the start, talking plainly and tasting
                every lot at the table. We work side by side with the people who
                grow it, roast it and serve it, so nothing gets lost on the way
                and the cup turns out better than we hoped.
              </p>
              <br />
              <p data-lines className="font-BrumeGrotesk-Medium text-start md:text-justify text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] text-foreground">
                You'll know the house style right away, yet no two coffees come
                out alike. Each one finds its own form in the harvest, the roast
                and the hands behind the counter that day.
              </p>
              <button className="group cursor-pointer transition-colors duration-300 border border-primary bg-primary focus-visible:bg-on-primary focus-visible:text-primary mt-8 text-on-primary w-70 max-w-full rounded-full p-3 text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] font-BrumeGrotesk-Medium">
                <RollText>Learn more about our coffee</RollText>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
