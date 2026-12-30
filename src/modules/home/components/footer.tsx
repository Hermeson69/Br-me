import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import lineArt from "@/assets/imgs/brume-linha.svg";
import footerImg from "@/assets/imgs/footer.webp";
import Logo from "@/shared/components/logo";
import RollText from "@/shared/components/ui/rollText";
import { LEGAL_LINKS, MENU_LINK, NAV_ITEMS } from "@/shared/data/site";
import { getLenis } from "@/shared/utils/useLenis";

const Label = ({ children }: { children: ReactNode }) => (
  <p className="text-sm font-semibold">({children})</p>
);

const Footer = () => {
  return (
    <footer
      data-theme="light"
      className="grid min-h-dvh gap-x-5 gap-y-14 bg-background px-5 pt-28 pb-8 text-foreground md:grid-cols-2 md:px-7 lg:grid-cols-3"
    >
      {/* Logo um pouco mais estreito que a foto */}
      <div className="md:row-span-2 md:w-[85%] lg:row-span-1 lg:w-[72%]">
        <img
          src={footerImg}
          alt="Three cups of cappuccino on a wooden table, among potted plants"
          width={551}
          height={824}
          loading="lazy"
          className="aspect-4/5 w-full object-cover"
        />
        <Logo className="mt-6 w-[95%]" />
      </div>

      <nav aria-label="Footer">
        <Label>Navigation</Label>
        <ul className="mt-3 font-display text-5xl font-bold tracking-[-0.03em] md:text-[2.75rem] xl:text-[3.25rem]">
          {[...NAV_ITEMS, MENU_LINK].map((item) => (
            <li key={item.href} className="-mt-[0.15em]">
              <a
                href={item.href}
                className="group block w-fit"
              >
                <RollText>{item.label}</RollText>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-14">
        <div>
          <Label>The Brand</Label>
          <p className="mt-4 max-w-[36ch] leading-snug font-medium">
            Brûme takes its name from the French word for mist: the one over the
            coffee hills at dawn, and the one that rises from your cup. Good
            beans, a warm room and no rush to leave.
          </p>
        </div>

        <div>
          <Label>Information</Label>
          <ul className="mt-4 font-medium">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group block w-fit py-0.5"
                >
                  <RollText>{link.label}</RollText>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <img
          src={lineArt}
          alt="A line becomes a horizon, the sun falls into it and turns it into a coffee cup"
          width={700}
          height={480}
          loading="lazy"
          className="h-auto w-full"
        />

        <div className="mt-auto flex items-center justify-between gap-6 text-sm font-medium">
          <p className="text-muted">© 2026 Brûme, a design project</p>
          <button
            type="button"
            onClick={() => getLenis()?.scrollTo(0)}
            className="group flex cursor-pointer items-center gap-1 py-2"
          >
            <RollText>Back to top</RollText>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
