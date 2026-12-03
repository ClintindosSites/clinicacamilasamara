import Image from "next/image";
import Link from "next/link";
import type { tratamentos } from "@/data/tratamento";

type HeroTratamentoProps = {
  tratamento: (typeof tratamentos)[number];
  whatsappUrl: string;
};

export default function HeroTratamento({
  tratamento,
  whatsappUrl,
}: HeroTratamentoProps) {
  return (
    <section
      aria-labelledby="tratamento-title"
      className="relative isolate overflow-hidden bg-[#082d28] text-marfim"
    >
      <div className="absolute inset-x-0 top-0 -z-20 h-72 sm:h-80 md:inset-0 md:h-full">
        <Image
          src={tratamento.imagem}
          alt={tratamento.imagemAlt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[65%_center]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,#082d28_100%)] md:bg-[linear-gradient(90deg,#082d28_0%,rgba(8,45,40,0.96)_34%,rgba(8,45,40,0.72)_52%,rgba(8,45,40,0.12)_82%)]"
        />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col px-5 pb-10 pt-52 sm:px-8 sm:pb-14 sm:pt-64 md:min-h-[36rem] md:justify-center md:py-16">
        <div className="max-w-xl">
          <Link
            href="/#tratamentos"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-marfim/85 underline-offset-4 hover:text-marfim hover:underline focus-visible:outline-turquesa"
          >
            <span aria-hidden="true">←</span>
            Todos os tratamentos
          </Link>

          <p className="mt-4 text-sm font-semibold text-turquesa">
            Santo Antônio · Belo Horizonte
          </p>

          <h1
            id="tratamento-title"
            className="mt-3 font-titulo text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {tratamento.nome}
          </h1>

          <p className="mt-4 max-w-md leading-relaxed text-marfim/90 sm:text-lg">
            {tratamento.descricao}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p>
              <strong className="text-3xl font-bold">{tratamento.preco}</strong>
              <span className="ml-2 text-sm text-marfim/85">por sessão</span>
            </p>

            <p className="rounded-full border border-marfim/30 px-3 py-1.5 text-sm font-medium">
              {tratamento.duracao}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-turquesa px-6 text-sm font-bold text-petroleo-escuro shadow-[0_10px_28px_rgba(82,237,188,0.22)] transition-colors hover:bg-marfim focus-visible:outline-turquesa"
          >
            Consultar horários pelo WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
