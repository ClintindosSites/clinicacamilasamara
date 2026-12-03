import type { tratamentos } from "@/data/tratamento";

type Tratamento = (typeof tratamentos)[number];

type Pergunta = {
  titulo: string;
  resposta: string;
};

const perguntasPorServico = {
  "drenagem-linfatica": [
    {
      titulo: "Como é feita a drenagem manual?",
      resposta:
        "A profissional realiza a técnica com as mãos, usando movimentos suaves e ritmados durante a sessão.",
    },
    {
      titulo: "A sessão Manual inclui manta térmica?",
      resposta:
        "A sessão Manual é realizada em maca aquecida e inclui o uso de óleos essenciais. A manta térmica faz parte do protocolo 360°.",
    },
  ],
  "drenagem-linfatica-360": [
    {
      titulo: "A sessão 360° inclui drenagem manual?",
      resposta:
        "Sim. A drenagem manual faz parte da sessão, junto com a manta térmica, o chá funcional e a aplicação de cosméticos corporais.",
    },
    {
      titulo: "Qual é a diferença entre a 360° e a Manual?",
      resposta:
        "Na Manual, o atendimento é dedicado à técnica feita com as mãos. Na 360°, a sessão é mais longa e reúne a técnica manual com as etapas complementares do protocolo.",
    },
  ],
} satisfies Record<Tratamento["slug"], Pergunta[]>;

type FAQTratamentoProps = {
  tratamento: Tratamento;
};

export default function FAQTratamento({ tratamento }: FAQTratamentoProps) {
  const perguntas = [
    ...perguntasPorServico[tratamento.slug],
    {
      titulo: "Qual é o valor e quanto tempo dura a sessão?",
      resposta: `A sessão custa ${tratamento.preco} e tem duração de ${tratamento.duracao}.`,
    },
    {
      titulo: "Como faço para marcar um horário?",
      resposta:
        "Toque no botão de WhatsApp desta página para falar com a clínica. A mensagem já vem com o nome da sessão que você está vendo.",
    },
  ];

  return (
    <section
      aria-labelledby="faq-tratamento-title"
      className="mt-10 grid items-start gap-6 md:grid-cols-[0.8fr_1.2fr] lg:mt-14 lg:gap-12"
    >
      <div>
        <h2
          id="faq-tratamento-title"
          className="font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-4xl"
        >
          Dúvidas sobre a sessão
        </h2>

        <p className="mt-3 max-w-sm leading-relaxed text-cafe-suave">
          Confira o que esperar antes de agendar.
        </p>
      </div>

      <div className="space-y-3">
        {perguntas.map(({ titulo, resposta }) => (
          <details
            key={titulo}
            className="group rounded-2xl border border-areia bg-marfim open:border-petroleo"
          >
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-cafe [&::-webkit-details-marker]:hidden">
              {titulo}

              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-creme text-lg text-petroleo group-open:bg-turquesa"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>

            <p className="px-5 pb-5 text-sm leading-relaxed text-cafe-suave sm:text-base">
              {resposta}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
