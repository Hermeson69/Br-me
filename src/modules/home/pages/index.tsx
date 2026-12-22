import Layout from "@/layout/base";
import type { Theme } from "@/shared/utils/useBackdropTheme";

type PlaceholderProps = { id: string; title: string; theme: Theme };

// Provisório: só marca o lugar de cada seção para testar a navegação e o header.
const Placeholder = ({ id, title, theme }: PlaceholderProps) => (
  <section
    id={id}
    data-theme={theme}
    className="flex min-h-dvh items-end bg-background px-5 pb-10 text-foreground md:px-7"
  >
    <h2 className="text-6xl font-medium tracking-[-0.03em] md:text-9xl">{title}</h2>
  </section>
);

const Home = () => {
  return (
    <Layout>
      <h1 className="sr-only">Brûme</h1>
      <Placeholder id="marca" title="A Marca" theme="dark" />
      <Placeholder id="colecao" title="Coleção" theme="light" />
      <Placeholder id="criacao" title="Criação" theme="dark" />
      <Placeholder id="galeria" title="Galeria" theme="light" />
      <Placeholder id="lista" title="Lista" theme="dark" />
    </Layout>
  );
};

export default Home;
