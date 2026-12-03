import { avaliacoes } from "@/data/avaliacoes";

const fonteAvaliacoes = "https://camilasamara.setmore.com/reviews";

export default function Avaliacoes() {
  if (avaliacoes.length === 0) return null;

  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-title"
      className="border-y border-areia bg-creme py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2
              id="avaliacoes-title"
              className="font-titulo text-3xl font-bold tracking-tight text-cafe sm:text-5xl"
            >
              O que as clientes dizem
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <strong className="text-xl text-cafe">
                <span className="sr-only">Nota média de </span>
                5,0<span className="sr-only"> de 5</span>
              </strong>

              <span
                aria-hidden="true"
                className="text-xl tracking-wide text-amber-500"
              >
                ★★★★★
              </span>

              <span className="text-sm text-cafe-suave">
                47 avaliações no Setmore
              </span>
            </div>
          </div>

          <a
            href={fonteAvaliacoes}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-petroleo px-4 text-sm font-semibold text-petroleo transition-colors hover:bg-petroleo hover:text-marfim"
          >
            Ver avaliações da clínica
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {avaliacoes.map(({ id, nome, depoimento, origem, nota }) => (
            <figure
              key={id}
              className="rounded-2xl border border-areia bg-white p-6 shadow-[0_12px_28px_rgba(0,60,53,0.07)]"
            >
              <figcaption className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-areia font-bold text-petroleo-escuro"
                >
                  {nome
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map(parte => parte.charAt(0).toUpperCase())
                    .join("")}
                </span>

                <div>
                  <p className="text-sm font-semibold text-cafe">{nome}</p>
                  <p className="text-xs text-cafe-suave">{origem}</p>
                </div>
              </figcaption>

              {nota !== undefined && (
                <p className="mt-3 text-amber-500">
                  <span className="sr-only">Nota {nota} de 5</span>
                  <span aria-hidden="true" className="tracking-wide">
                    {"★".repeat(nota)}
                    {"☆".repeat(5 - nota)}
                  </span>
                </p>
              )}

              <blockquote className="mt-4 text-sm leading-relaxed text-cafe-suave">
                <p>“{depoimento}”</p>
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
