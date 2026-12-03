import { avaliacoes } from "@/data/avaliacoes";
import type { tratamentos } from "@/data/tratamento";

type AvaliacaoTratamentoProps = {
  slug: (typeof tratamentos)[number]["slug"];
};

const destaquePorServico = {
  "drenagem-linfatica": {
    avaliacaoIds: ["isabela", "vitoria-marcal"],
    titulo: "O que dizem sobre o atendimento",
  },
  "drenagem-linfatica-360": {
    avaliacaoIds: ["claudia-mara", "maria-luiza-marcal"],
    titulo: "O que dizem sobre a clínica",
  },
} satisfies Record<
  AvaliacaoTratamentoProps["slug"],
  { avaliacaoIds: string[]; titulo: string }
>;

export default function AvaliacaoTratamento({
  slug,
}: AvaliacaoTratamentoProps) {
  const destaque = destaquePorServico[slug];
  const avaliacoesDoServico = avaliacoes.filter(({ id }) =>
    destaque.avaliacaoIds.includes(id)
  );

  if (avaliacoesDoServico.length === 0) return null;
  return (
    <section
      aria-labelledby="avaliacao-tratamento-title"
      className="mt-10 grid items-center gap-6 rounded-3xl border border-areia bg-creme p-5 sm:p-8 md:grid-cols-[0.8fr_1fr] lg:mt-14 lg:gap-12 lg:p-12"
    >
      <h2
        id="avaliacao-tratamento-title"
        className="font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-4xl"
      >
        {destaque.titulo}
      </h2>

      <div className="grid gap-4">
        {avaliacoesDoServico.map(({ id, nome, depoimento, origem, nota }) => {
          const iniciais = nome
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(parte => parte.charAt(0).toUpperCase())
            .join("");

          return (
            <figure
              key={id}
              className="rounded-2xl border border-areia bg-white p-5 shadow-[0_8px_24px_rgba(0,60,53,0.07)] sm:p-6"
            >
              <figcaption className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-areia text-sm font-bold text-petroleo-escuro"
                >
                  {iniciais}
                </span>

                <div>
                  <p className="text-sm font-semibold text-cafe">{nome}</p>
                  <p className="mt-0.5 text-xs text-cafe-suave">
                    {origem === "Google" ? "Avaliação do Google" : origem}
                  </p>
                </div>
              </figcaption>

              {nota !== undefined && (
                <p className="mt-3 text-lg leading-none tracking-wide text-amber-500">
                  <span className="sr-only">Nota {nota} de 5</span>
                  <span aria-hidden="true">
                    {"★".repeat(nota)}
                    {"☆".repeat(5 - nota)}
                  </span>
                </p>
              )}

              <blockquote className="mt-3 text-sm leading-relaxed text-cafe-suave sm:text-base">
                <p>“{depoimento}”</p>
              </blockquote>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
