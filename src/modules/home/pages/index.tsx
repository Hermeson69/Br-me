import Layout from "@/layout/base";
import Hero from "@/modules/home/components/hero";
import StackSection from "@/shared/components/stackSection";
import { Breand } from "../components/breand";
import { Collection } from "../components/collection";
import { Gallery } from "../components/gallery";
import { Process } from "../components/process";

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
      <Gallery />
    </Layout>
  );
};

export default Home;
