import Layout from "@/layout/base";
import Hero from "@/modules/home/components/hero";
import StackSection from "@/shared/components/stackSection";

type PlaceholderProps = { id: string; title: string };

const Placeholder = ({ id, title }: PlaceholderProps) => (
  <section
    id={id}
    data-theme="light"
    className="flex min-h-dvh items-end bg-background px-5 pb-10 text-foreground md:px-7"
  >
    <h2 className="text-hero">{title}</h2>
  </section>
);

const Home = () => {
  return (
    <Layout>
      <h1 className="sr-only">Brûme</h1>
      <Hero />
      <StackSection id="marca" className="flex items-end px-5 pb-10 md:px-7">
        <h2 className="text-hero">A Marca</h2>
      </StackSection>
      <Placeholder id="colecao" title="Coleção" />
      <Placeholder id="criacao" title="Criação" />
      <Placeholder id="galeria" title="Galeria" />
      <Placeholder id="lista" title="Lista" />
    </Layout>
  );
};

export default Home;
