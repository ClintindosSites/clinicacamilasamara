import type { tratamentos } from "@/data/tratamento";

type ComoFuncionaTratamentoProps = {
  tratamento: (typeof tratamentos)[number];
};

export default function ComoFuncionaTratamento({
  tratamento,
}: ComoFuncionaTratamentoProps) {
  return (
    <section
      aria-labelledby="sessao-title"
      className="grid gap-8 rounded-3xl border border-areia bg-marfim bg-[radial-gradient(ellipse_at_bottom_left,#daf6ea_0%,transparent_60%)] p-5 sm:p-8 md:grid-cols-[1.1fr_1fr] md:items-start lg:gap-12 lg:p-12"
    >
      <div>
        <h2
          id="sessao-title"
          className="font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-4xl lg:text-5xl"
        >
          Como é a sessão
        </h2>

        <p className="mt-4 max-w-lg leading-relaxed text-cafe-suave sm:text-lg">
          {tratamento.comoFunciona}
        </p>
      </div>

      <div className="rounded-2xl bg-petroleo-escuro p-5 text-marfim shadow-[0_16px_36px_rgba(0,60,53,0.18)] sm:p-7">
        <h3 className="font-titulo text-xl font-bold sm:text-2xl">
          O que está incluído
        </h3>

        <ul className="mt-4 divide-y divide-marfim/15">
          {tratamento.inclui.map(item => (
            <li key={item} className="flex items-start gap-3 py-3">
              <span
                aria-hidden="true"
                className="grid size-6 shrink-0 place-items-center rounded-full bg-turquesa text-sm font-bold text-petroleo-escuro"
              >
                ✓
              </span>

              <span className="text-sm leading-6 text-marfim sm:text-base">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
