import { useRef } from "react";
import BranchFan from "@/shared/components/branchFan";
import RollText from "@/shared/components/ui/rollText";
import { CustomEase, gsap, SplitText, useGSAP } from "@/shared/utils/useLenis";
import leaves from "@/assets/imgs/florada/brume-botanica-folhas.webp";
import coffeeTree from "@/assets/imgs/florada/brume-botanica-pe.webp";
import yellowCherries from "@/assets/imgs/florada/brune-botanica-carregada-2.webp";

const STAGES = ["Planting", "Flowering", "Harvest", "Drying", "Roasting", "Brewing"];

const OPEN = CustomEase.create("open", "0.65, 0, 0.15, 1");
const SETTLE = CustomEase.create("settle", "0.16, 1, 0.3, 1");

export const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-statement] p", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-statement]",
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.3,
            },
          },
        );

        gsap
          .timeline({
            scrollTrigger: { trigger: "[data-frame]", start: "center 90%", once: true },
          })
          .from("[data-label]", { yPercent: 110, duration: 0.9, ease: "power4.out" }, 0)
          .fromTo(
            "[data-frame]",
            { clipPath: "inset(50% 50% 50% 50%)", scale: 0.96 },
            { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.3, ease: OPEN },
            0,
          )
          .from("[data-frame]", { opacity: 0, duration: 0.23, ease: "none" }, 0)
          .from("[data-frame] img", { scale: 1.1, duration: 1.55, ease: SETTLE }, 0);

        gsap
          .timeline({
            defaults: { duration: 0.9, ease: "power4.out", stagger: 0.08 },
            scrollTrigger: { trigger: "[data-stages]", start: "top 90%", once: true },
          })
          .from("[data-stage]", { yPercent: 110 }, 0)
          .from("[data-rule]", { scaleX: 0 }, 0.1);
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="criacao"
      data-theme="light"
      className="relative bg-background px-5 pt-16 pb-64 font-BrumeGrotesk-Medium text-foreground md:px-7 md:pt-24 md:pb-96"
    >
      <BranchFan
        src={leaves}
        width={940}
        height={1500}
        drift={[120, 0]}
        tilt={45}
        className="[--w:6rem] bottom-8 left-[calc(var(--w)*-0.15)] md:[--w:min(20vw,14rem)] md:bottom-12"
        imgClassName="origin-[10%_99%]"
      />
      <BranchFan
        src={yellowCherries}
        width={1107}
        height={1500}
        drift={[-100, 100]}
        className="-scale-x-100 [--w:7.5rem] right-[calc(var(--w)*-0.1)] bottom-14 md:[--w:min(26vw,18.75rem)] md:bottom-32"
        imgClassName="origin-[0%_7%]"
      />
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
        <div className="w-full max-w-md lg:col-span-5">
          <h2 className="overflow-hidden font-BrumeGrotesk-Medium text-sm leading-[1.5] font-normal tracking-[-0.02em] uppercase">
            <span data-label className="block">
              (Our process)
            </span>
          </h2>

          <div data-frame className="mt-3 aspect-square overflow-hidden bg-surface">
            <img
              src={coffeeTree}
              alt="Coffee tree with ripe cherries and exposed roots"
              width={941}
              height={1288}
              loading="lazy"
              className="size-full object-contain p-6 mix-blend-multiply"
            />
          </div>

          <ol data-stages className="mt-4">
            {STAGES.map((stage, index) => (
              <li key={stage} className="relative overflow-hidden py-1.5 text-base tracking-[-0.02em]">
                <span data-stage className="flex gap-4">
                  <span aria-hidden="true" className="text-muted tabular-nums">
                    ({String(index + 1).padStart(2, "0")})
                  </span>
                  {stage}
                </span>
                <span
                  data-rule
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left bg-border"
                />
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <div
            data-statement
            className="max-w-[21em] space-y-[0.7em] text-[clamp(1.65rem,5vw,2.75rem)] lg:text-[clamp(2rem,3.2vw,3.75rem)] leading-[1.1] tracking-[-0.04em]"
          >
            <p className="before:inline-block before:w-[1.6em] before:content-['']">
              Our approach at Brûme is made to keep the journey from branch to cup as clear as it
              is good.
            </p>
            <p>
              In six stages, we look after the origin, the roast and the pour. At every step,
              you'll know what you're drinking and the hands behind it.
            </p>
          </div>

          <a href="/#galeria" className="btn group mt-10 text-sm uppercase md:mt-14">
            <RollText>Get to know our process</RollText>
          </a>
        </div>
      </div>
    </section>
  );
};
