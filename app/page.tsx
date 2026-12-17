import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Servicos from "../components/Servicos";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Servicos />
      </main>
    </>
  );
}