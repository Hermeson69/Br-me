import type { ReactNode } from "react";
import footerImg from "@/assets/imgs/footer.webp";
import Logo from "@/shared/components/logo";
import { EMAIL, EXTERNAL_LINKS, NAV_ITEMS, WAITLIST } from "@/shared/data/site";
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
          alt="Três xícaras de cappuccino sobre uma mesa de madeira, entre vasos de plantas"
          width={551}
          height={824}
          loading="lazy"
          className="aspect-4/5 w-full object-cover"
        />
        <Logo className="mt-6 w-[95%]" />
      </div>

      <nav aria-label="Rodapé">
        <Label>Navegação</Label>
        <ul className="group/list mt-3 text-5xl font-semibold tracking-[-0.03em] md:text-[2.75rem] xl:text-[3.25rem]">
          {[...NAV_ITEMS, WAITLIST].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block w-fit py-1 leading-[1.1] transition-colors duration-200 group-hover/list:text-foreground/35 hover:text-foreground!"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-14">
        <div>
          <Label>A Marca</Label>
          <p className="mt-4 max-w-[36ch] leading-snug font-medium">
            Texto sobre a marca.
          </p>
        </div>

        <div>
          <Label>Informações</Label>
          <ul className="mt-4 font-medium">
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-block py-1 underline-offset-4 hover:underline"
              >
                {EMAIL}
              </a>
            </li>
            {EXTERNAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex items-center justify-between gap-6 text-sm font-medium">
          <p className="text-muted">© 2026 Brûme</p>
          <button
            type="button"
            onClick={() => getLenis()?.scrollTo(0)}
            className="cursor-pointer py-2 underline-offset-4 hover:underline"
          >
            Voltar ao topo <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
