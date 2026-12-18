import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Servicos from "../components/Servicos";
import Sobre from "../components/Sobre";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Servicos />
        <Sobre />
      </main>
    </>
  );
}