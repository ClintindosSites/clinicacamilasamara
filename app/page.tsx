import Agendamento from "@/components/Agendamento";
import Clinica from "@/components/Clinica";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import OQueFazemos from "@/components/OQueFazemos";
import Tratamentos from "@/components/Tratamentos";
import Avaliacoes from "@/components/Avaliacoes";
export default function HomePage() {
  return (
    <main>
      <Hero />
      <OQueFazemos />
      <Tratamentos />
      <Clinica />
      <Avaliacoes />
      <FAQ />
      <Agendamento />
    </main>
  );
}
