import type { tratamentos } from "@/data/tratamento";
import Image from "next/image";

type AgendamentoTratamentoProps = {
  tratamento: (typeof tratamentos)[number];
  whatsappUrl: string;
};

const endereco = "Rua Benvinda de Carvalho, 239, sala 202";
const localizacao = "Santo Antônio, Belo Horizonte – MG";

const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${endereco}, ${localizacao}`
)}`;

export default function AgendamentoTratamento({
  tratamento,
  whatsappUrl,
}: AgendamentoTratamentoProps) {
  return (
    <section
      aria-labelledby="agendar-servico-title"
      className="relative isolate mt-12 grid gap-7 overflow-hidden rounded-3xl bg-petroleo-escuro p-6 text-marfim shadow-[0_20px_50px_rgba(0,60,53,0.18)] sm:p-9 md:grid-cols-[1fr_auto] md:items-center lg:mt-16 lg:p-12"
    >
      <Image
        src={tratamento.imagem}
        alt=""
        fill
        sizes="(max-width: 1279px) 100vw, 1216px"
        loading="lazy"
        className="-z-20 object-cover object-[65%_center]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(4,35,31,0.97)_0%,rgba(4,35,31,0.85)_62%,rgba(4,35,31,0.68)_100%)] md:bg-[linear-gradient(90deg,rgba(4,35,31,0.98)_0%,rgba(4,35,31,0.90)_38%,rgba(4,35,31,0.55)_68%,rgba(4,35,31,0.22)_100%)]"
      />

      <div>
        <h2
          id="agendar-servico-title"
          className="font-titulo text-3xl leading-tight font-bold tracking-tight sm:text-4xl"
        >
          Agende sua sessão
        </h2>

        <p className="mt-3 font-medium">{tratamento.nome}</p>

        <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <strong className="text-3xl font-bold text-turquesa">
            {tratamento.preco}
          </strong>
          <span className="text-sm text-marfim/90">
            por sessão · {tratamento.duracao}
          </span>
        </p>

        <address className="mt-5 text-sm leading-relaxed not-italic">
          <a
            href={mapaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-marfim/90 underline decoration-marfim/50 underline-offset-4 hover:text-turquesa focus-visible:outline-turquesa"
          >
            {endereco}
            <br />
            {localizacao}
            <span aria-hidden="true"> ↗</span>
          </a>
        </address>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-13 w-fit items-center justify-center gap-2 rounded-full bg-turquesa px-5 py-3 text-center text-sm font-bold text-petroleo-escuro transition-colors hover:bg-marfim focus-visible:outline-turquesa"
      >
        Consultar horários pelo WhatsApp
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
