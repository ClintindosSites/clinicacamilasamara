import Image from "next/image";
import VideoClinica from "@/components/VideoClinica";

const endereco = "Rua Benvinda de Carvalho, 239, sala 202";
const localizacao = "Santo Antônio, Belo Horizonte – MG";
const consultaMapa = encodeURIComponent(`${endereco}, ${localizacao}`);

const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`;
const mapaEmbedUrl = `https://maps.google.com/maps?q=${consultaMapa}&z=16&output=embed`;

const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
  "Olá! Gostaria de saber mais sobre os atendimentos da Clínica Camila Samara."
)}`;

export default function Clinica() {
  return (
    <section
      id="clinica"
      aria-labelledby="clinica-title"
      className="border-t border-areia bg-marfim bg-[radial-gradient(ellipse_at_bottom_left,#dff7ee_0%,transparent_55%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 md:grid-cols-[0.9fr_1fr] lg:gap-16">
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-areia shadow-[0_20px_50px_rgba(0,60,53,0.14)] md:aspect-5/4">
            <VideoClinica />
          </div>

          <div>
            <p className="text-sm font-semibold text-petroleo">
              Clínica Camila Samara · Santo Antônio, BH
            </p>

            <h2
              id="clinica-title"
              className="mt-3 font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-5xl"
            >
              Um espaço para cuidar de você
            </h2>

            <p className="mt-5 leading-relaxed text-cafe-suave">
              Camila Samara é formada em Estética e Cosmetologia e se
              especializou em drenagem linfática. Em sua clínica no Santo
              Antônio, ela reúne cuidados corporais, faciais e experiências de
              spa em um ambiente pensado para você desacelerar.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium text-petroleo-escuro">
              {[
                "Cuidados corporais",
                "Cuidados faciais",
                "Experiências de spa",
              ].map(categoria => (
                <li
                  key={categoria}
                  className="rounded-full border border-areia bg-creme px-3 py-2"
                >
                  {categoria}
                </li>
              ))}
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-petroleo px-5 text-sm font-semibold text-marfim transition-colors hover:bg-petroleo-escuro"
            >
              Converse com a clínica pelo WhatsApp
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-3xl bg-petroleo-escuro text-marfim shadow-[0_20px_50px_rgba(0,60,53,0.14)] md:grid-cols-[0.85fr_1.15fr] lg:mt-16">
          <div className="self-center p-6 sm:p-9 lg:p-12">
            <h3 className="font-titulo text-2xl font-bold sm:text-3xl">
              Como chegar à clínica
            </h3>

            <address className="mt-4 leading-relaxed text-marfim/90 not-italic">
              {endereco}
              <br />
              {localizacao}
            </address>

            <p className="mt-3 text-sm text-marfim/80">
              Atendimento com horário agendado.
            </p>

            <a
              href={mapaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-turquesa px-4 text-sm font-semibold text-petroleo-escuro transition-colors hover:bg-marfim focus-visible:outline-turquesa"
            >
              Abrir no Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <iframe
            src={mapaEmbedUrl}
            title="Mapa da Clínica Camila Samara no bairro Santo Antônio, em Belo Horizonte"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block h-72 w-full border-0 bg-areia md:h-full md:min-h-80"
          />
        </div>
      </div>
    </section>
  );
}
