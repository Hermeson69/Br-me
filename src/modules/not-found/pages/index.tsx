import { Link } from "react-router-dom";
import Layout from "@/layout/base";

const NotFound = () => {
  return (
    <Layout>
      <section className="flex min-h-dvh flex-col justify-end px-5 pb-10 md:px-7">
        <h1 className="max-w-[12ch] text-5xl font-medium tracking-[-0.03em] md:text-8xl">
          Página não encontrada
        </h1>
        <Link to="/" className="mt-6 w-fit py-2 text-lg font-medium underline underline-offset-4">
          Voltar ao início
        </Link>
      </section>
    </Layout>
  );
};

export default NotFound;
