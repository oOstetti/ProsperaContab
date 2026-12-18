import Image from "next/image";
import "./entrada.css";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Servicos from "../components/Servicos";
import Sobre from "../components/Sobre";
import Contato from "../components/Contato";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      {/* Abertura decorativa. A página já está disponível por baixo. */}
      <div className="prospera-entrada" aria-hidden="true">
        <Image
          src="/marca/logo-vertical.png"
          alt=""
          width={900}
          height={640}
          sizes="(max-width: 448px) 58vw, 260px"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <Navbar />

      <main>
        <Hero />
        <Servicos />
        <Sobre />
        <Contato />
      </main>

      <Footer />
    </>
  );
}
