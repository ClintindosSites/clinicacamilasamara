import Image from "next/image";
import Link from "next/link";
import { tratamentos } from "@/data/tratamento";

export default function Tratamentos() {
  return (
    <section
      id="tratamentos"
      aria-labelledby="tratamentos-title"
      className="bg-creme bg-[radial-gradient(ellipse_at_top_right,#c9f5e6_0%,transparent_58%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <h2
            id="tratamentos-title"
            className="font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-5xl"
          >
            Tratamentos em destaque
          </h2>

          <p className="mt-4 text-base leading-relaxed text-cafe-suave">
            Conheça as duas sessões de drenagem da Clínica Camila Samara e veja
            o que cada atendimento inclui.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {tratamentos.map(tratamento => (
            <article
              key={tratamento.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-areia bg-marfim shadow-[0_16px_42px_rgba(0,60,53,0.10)]"
            >
              <div className="relative aspect-video bg-areia">
                <Image
                  src={tratamento.imagem}
                  alt={tratamento.imagemAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                  className="object-cover"
                />

                <span className="absolute right-4 bottom-4 rounded-full bg-petroleo-escuro px-3 py-1.5 text-xs font-semibold text-marfim">
                  {tratamento.duracao}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <h3 className="font-titulo text-xl leading-tight font-bold tracking-tight text-cafe sm:text-2xl">
                  {tratamento.nome}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-cafe-suave sm:text-base">
                  {tratamento.descricao}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-areia pt-5">
                    <p>
                      <strong className="text-xl font-bold text-petroleo-escuro">
                        {tratamento.preco}
                      </strong>
                      <span className="ml-2 text-xs text-cafe-suave">
                        por sessão
                      </span>
                    </p>

                    <Link
                      href={`/procedimentos-esteticos/${tratamento.slug}/`}
                      aria-label={`Conhecer ${tratamento.nome}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-petroleo px-4 text-sm font-semibold text-marfim transition-colors hover:bg-petroleo-escuro"
                    >
                      Ver tratamento
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
