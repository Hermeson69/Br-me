import { useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Registro único: importe gsap e os plugins daqui, sem registrar de novo.
gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger, SplitText);

let lenis: Lenis | null = null;

/** Instância ativa, para usar em eventos: getLenis()?.stop(), .start(), .scrollTo("#id") */
export const getLenis = () => lenis;

/** Scroll suave sincronizado com o GSAP. Chame uma única vez, na raiz do app. */
export function useLenis() {
  useEffect(() => {
    const instance = new Lenis({
      lerp: 0.08,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      autoRaf: false, // quem move o Lenis é o ticker do GSAP
    });
    lenis = instance;

    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    // Sem isso, o GSAP ajusta o tempo após um travamento e o scroll sai de sincronia.
    gsap.ticker.lagSmoothing(0);

    // A fonte final muda a altura dos textos, então as posições são recalculadas.
    let active = true;
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33); // padrão do GSAP
      instance.destroy();
      lenis = null;
    };
  }, []);
}

export { CustomEase, gsap, ScrollTrigger, SplitText, useGSAP };
