import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "@/shared/components/logo";
import RollText from "@/shared/components/ui/rollText";
import { NAV_ITEMS } from "@/shared/data/site";
import { useBackdropTheme } from "@/shared/utils/useBackdropTheme";
import { getLenis, gsap } from "@/shared/utils/useLenis";
import MobileMenu from "./mobileMenu";
import { useWindowScroll } from "react-use";

const Header = () => {
  const lastScrollYRef = useRef(0);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const { theme, overFooter } = useBackdropTheme(navContainerRef);
  const [isOpen, setIsOpen] = useState(false);
  const handleClosed = useCallback(() => setIsOpen(false), []);

  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    const navConfig = navContainerRef.current;
    const lastScrollY = lastScrollYRef.current;

    if (currentScrollY === 0) {
      navConfig?.classList.remove("floating-nav");
      gsap.to(navConfig, { y: 0, opacity: 1, duration: 0.2 });
    } else if (currentScrollY > lastScrollY) {
      navConfig?.classList.add("floating-nav");
      gsap.to(navConfig, { y: -100, opacity: 0, duration: 0.2 });
    } else if (currentScrollY < lastScrollY) {
      navConfig?.classList.add("floating-nav");
      gsap.to(navConfig, { y: 0, opacity: 1, duration: 0.2 });
    }

    lastScrollYRef.current = currentScrollY;
  }, [currentScrollY]);

  return (
    <header
      ref={navContainerRef}
      data-theme={theme}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_auto] items-center gap-3 text-foreground transition-colors duration-300 px-5 py-5 md:grid-cols-[auto_1fr_auto] md:gap-8 lg:grid-cols-[34%_1fr_auto] md:px-7 md:py-6"
    >
      <Link
        to="/"
        onClick={() => getLenis()?.scrollTo(0)}
        // O rodapé tem o próprio logo; aqui ele cobriria os links no celular.
        className={`pointer-events-auto justify-self-start transition-[opacity,visibility] duration-300 ${
          overFooter ? "invisible opacity-0" : ""
        }`}
      >
        <Logo className="w-20 md:w-24" />
      </Link>

      <nav aria-label="Main" className="hidden md:block">
        <ul className="pointer-events-auto flex w-fit items-center gap-1 font-display font-medium">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="group relative block px-2 py-1.5">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-foreground/15 transition-transform duration-300 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100"
                />
                <span className="relative whitespace-nowrap">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Link
        to="/menu"
        onClick={() => getLenis()?.scrollTo(0)}
        className="btn group pointer-events-auto min-h-10 px-5 text-sm uppercase"
      >
        <RollText>Menu</RollText>
      </Link>

      <div className="pointer-events-auto md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation"
          aria-haspopup="dialog"
          className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
        >
          <Menu size={26} strokeWidth={1.5} />
        </button>
      </div>

      {isOpen && <MobileMenu onClosed={handleClosed} />}
    </header>
  );
};

export default Header;
