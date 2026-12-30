import { useRef, useState } from "react";
import vanilla from "@/assets/imgs/florada/brume-botanica-baunilha.webp";
import { MENU_GROUPS } from "@/modules/menu/data/menu";
import { SectionLabel } from "@/shared/components/sectionLabel";
import { gsap, useGSAP } from "@/shared/utils/useLenis";

const ITEMS = MENU_GROUPS.flatMap((group) => group.items);

const MenuList = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shown = useRef(ITEMS[0].name);
  const [active, setActive] = useState(ITEMS[0].name);

  // A foto acompanha a altura do item, sem sair da coluna.
  const cardOffset = () => {
    const track = trackRef.current!;
    const card = cardRef.current!;
    const item = listRef.current!.querySelector<HTMLElement>(`[data-item="${shown.current}"]`)!;
    const { top, height } = item.getBoundingClientRect();
    const center = top + height / 2 - track.getBoundingClientRect().top;
    return gsap.utils.clamp(
      0,
      Math.max(0, track.clientHeight - card.offsetHeight),
      center - card.offsetHeight / 2,
    );
  };

  useGSAP(
    () => {
      const place = () => gsap.set(cardRef.current, { y: cardOffset() });
      const observer = new ResizeObserver(place);
      observer.observe(trackRef.current!);
      return () => observer.disconnect();
    },
    { scope: listRef },
  );

  const select = (name: string) => {
    if (name === shown.current) return;
    const index = (value: string) => ITEMS.findIndex((item) => item.name === value);
    const down = index(name) > index(shown.current);
    const photos = gsap.utils.toArray<HTMLElement>("[data-photo]");
    const leaving = photos[index(shown.current)];
    const entering = photos[index(name)];
    shown.current = name;
    setActive(name);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = { ease: "power3.out", duration: reduced ? 0 : 0.55, overwrite: true };

    gsap.set(photos, { zIndex: 0 });
    gsap.set(leaving, { zIndex: 1, yPercent: 0, overwrite: true });
    gsap.set(entering, { zIndex: 2 });
    gsap.fromTo(entering, { yPercent: down ? -100 : 100 }, { yPercent: 0, ...motion });
    gsap.fromTo(
      entering.querySelector("img"),
      { yPercent: down ? 20 : -20, scale: 1.06 },
      { yPercent: 0, scale: 1, ...motion },
    );
    gsap.to(cardRef.current, { y: cardOffset(), ...motion });
  };

  return (
    <div
      ref={listRef}
      className="mt-8 grid grid-cols-[minmax(0,1fr)_5rem] gap-x-4 gap-y-10 font-BrumeGrotesk-Medium sm:grid-cols-[minmax(0,1fr)_7.5rem] md:mt-10 md:grid-cols-[minmax(8rem,22%)_minmax(0,1fr)_26%] md:gap-x-8"
    >
      <div className="col-span-2 flex flex-col md:col-span-1">
        <SectionLabel animated={false}>What we serve</SectionLabel>
        <p className="mt-3 max-w-[28ch] text-base leading-[1.35] tracking-[-0.02em]">
          A short list, made with care. Ask at the counter about the bean of the week.
        </p>
        <img
          src={vanilla}
          alt=""
          width={828}
          height={1500}
          loading="lazy"
          className="mt-auto hidden h-auto w-[85%] md:block"
        />
      </div>

      <div className="space-y-10">
        {MENU_GROUPS.map((group) => (
          <div key={group.title}>
            <SectionLabel animated={false}>{group.title}</SectionLabel>
            <ul className="mt-2 space-y-3">
              {group.items.map(({ name, note, price }) => (
                <li key={name}>
                  <button
                    type="button"
                    data-item={name}
                    aria-pressed={name === active}
                    onPointerEnter={() => select(name)}
                    onFocus={() => select(name)}
                    onClick={() => select(name)}
                    className="group block w-full cursor-pointer text-left"
                  >
                    <span
                      className={`block text-[clamp(1.5rem,7.5vw,3.5rem)] leading-[1.03] tracking-[-0.04em] transition-colors duration-300 ease-(--ease) md:text-[2.5rem] ${
                        name === active ? "text-foreground" : "text-foreground/25"
                      }`}
                    >
                      {name}
                    </span>
                    <span className="flex flex-wrap gap-x-3 text-sm leading-[1.4] tracking-[-0.02em]">
                      <span className="tabular-nums">{price}</span>
                      <span className="text-muted">{note}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div ref={trackRef} aria-hidden="true" className="pointer-events-none">
        <div ref={cardRef} className="relative aspect-square overflow-hidden bg-surface">
          {ITEMS.map(({ name, image }, index) => (
            <div
              key={name}
              data-photo
              className={`absolute inset-0 overflow-hidden ${index === 0 ? "z-1" : "z-0"}`}
            >
              <img src={image} alt="" loading="lazy" className="size-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuList;
