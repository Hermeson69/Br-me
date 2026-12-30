import { useEffect, type ReactNode } from "react";
import Footer from "@/modules/home/components/footer";
import Header from "@/modules/home/components/header";

type Props = { children: ReactNode };

const Layout = ({ children }: Props) => {
  // As páginas carregam sob demanda, então a âncora da URL ainda não existe
  // quando o navegador tenta rolar até ela.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a
        href="#content"
        className="fixed top-3 left-3 z-[60] -translate-y-20 bg-foreground px-4 py-3 font-semibold text-background focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="content" tabIndex={-1} className="w-full overflow-x-clip outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
