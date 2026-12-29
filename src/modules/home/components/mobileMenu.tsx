import { useRef } from "react";
import { X } from "lucide-react";
import Logo from "@/shared/components/logo";
import CtaLink from "@/shared/components/ui/ctaLink";
import { EMAIL, EXTERNAL_LINKS, NAV_ITEMS, WAITLIST } from "@/shared/data/site";
import { getLenis, gsap, useGSAP } from "@/shared/utils/useLenis";

/** Menu em tela cheia. O <dialog> nativo já cuida do foco e da tecla Esc. */
const MobileMenu = ({ onClosed }: { onClosed: () => void }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);

  useGSAP(
    () => {
      dialogRef.current?.showModal();
      getLenis()?.stop();

      gsap.from(dialogRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" });
      gsap.from("[data-menu-item]", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.15,
      });

      return () => getLenis()?.start();
    },
    { scope: dialogRef },
  );

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    // Libera o scroll já no clique, senão o Lenis ignora o link de âncora.
    getLenis()?.start();
    gsap.to(dialogRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      overwrite: true,
      onComplete: onClosed,
    });
  };

  return (
    <dialog
      ref={dialogRef}
      data-theme="dark"
      aria-label="Menu"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClose={onClosed}
      className="pointer-events-auto m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background text-foreground"
    >
      <div className="flex min-h-full flex-col px-5 pt-5 pb-8">
        <div className="flex items-center justify-between">
          <Logo className="w-20" />
          <button
            type="button"
            onClick={close}
            aria-label="Fechar menu"
            className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
          >
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>

        <ul className="flex flex-1 flex-col justify-center gap-2 py-10">
          {NAV_ITEMS.map((item) => (
            <li key={item.href} data-menu-item>
              <a
                href={item.href}
                onClick={close}
                className="block py-1 font-display text-5xl font-bold tracking-[-0.03em]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div data-menu-item>
          <CtaLink href={WAITLIST.href} onClick={close}>
            {WAITLIST.label}
          </CtaLink>
          <ul className="mt-8 flex flex-wrap gap-x-6 text-sm text-muted">
            <li>
              <a href={`mailto:${EMAIL}`} onClick={close} className="block py-2">
                {EMAIL}
              </a>
            </li>
            {EXTERNAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={close}
                  className="block py-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
};

export default MobileMenu;
