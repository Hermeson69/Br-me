import Layout from "@/layout/base";
import Hero from "@/modules/home/components/hero";
import StackSection from "@/shared/components/stackSection";
import { Breand } from "../components/breand";
import { Collection } from "../components/collection";
import { Process } from "../components/process";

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
      <StackSection id="marca" className=" pt-28 md:px-7">
        <Breand />
      </StackSection>
      <Collection />
      <Process />
      <Placeholder id="galeria" title="Galeria" />
    </Layout>
  );
};

export default Home;
