import { Link } from "react-router-dom";
import notFoundImg from "@/assets/imgs/404-pixel.svg";
import Layout from "@/layout/base";

const NotFound = () => {
  return (
    <Layout>
      <section className="flex min-h-dvh flex-col justify-end px-5 pt-28 pb-10 md:px-7">
        {/* Larguras múltiplas de 60: mantêm os pixels do desenho (120 x 84) nítidos. */}
        <img
          src={notFoundImg}
          alt="Xícara de café com uma lanterna, perdida na neblina ao lado de uma placa 404"
          width={120}
          height={84}
          className="mb-8 w-75 select-none md:w-90"
        />
        <h1 className="max-w-[12ch]">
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
