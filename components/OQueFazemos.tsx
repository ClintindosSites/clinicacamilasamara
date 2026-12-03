const cuidados = [
  {
    titulo: "Cuidados corporais",
    descricao:
      "Drenagem linfática manual, drenagem 360° e massagem modeladora.",
    link: {
      href: "#tratamentos",
      texto: "Conheça as sessões de drenagem",
    },
  },
  {
    titulo: "Cuidados faciais",
    descricao:
      "Limpeza de pele, hidratação e outros cuidados faciais. Converse com a clínica para escolher o atendimento.",
  },
  {
    titulo: "Experiências de spa",
    descricao:
      "Massagem relaxante, massagem com pedras quentes e Day Spa para reservar um tempo para você.",
  },
];

export default function OQueFazemos() {
  return (
    <section
      id="o-que-fazemos"
      aria-labelledby="o-que-fazemos-title"
      className="bg-marfim py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="o-que-fazemos-title"
            className="font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-5xl"
          >
            O que fazemos na clínica
          </h2>

          <p className="mt-4 leading-relaxed text-cafe-suave">
            Do cuidado com a pele a uma pausa para relaxar, conheça os
            atendimentos da Camila Samara em Santo Antônio.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-6">
          {cuidados.map(({ titulo, descricao, link }) => (
            <article
              key={titulo}
              className="flex flex-col rounded-3xl border border-areia bg-creme p-6 shadow-[0_12px_32px_rgba(0,60,53,0.07)] lg:p-8"
            >
              <h3 className="font-titulo text-xl font-bold text-petroleo-escuro">
                {titulo}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-cafe-suave sm:text-base">
                {descricao}
              </p>

              {link && (
                <a
                  href={link.href}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-4 text-sm font-semibold text-petroleo underline-offset-4 hover:underline"
                >
                  {link.texto}
                  <span aria-hidden="true">↓</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
