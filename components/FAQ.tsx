const perguntas = [
  {
    pergunta: "Onde fica a Clínica Camila Samara?",
    resposta:
      "Na Rua Benvinda de Carvalho, 239, sala 202, no bairro Santo Antônio, em Belo Horizonte. Você pode abrir o mapa na seção A clínica.",
  },
  {
    pergunta: "Como faço para agendar um atendimento?",
    resposta:
      "Use o botão de WhatsApp do site, diga qual atendimento você procura e consulte os horários disponíveis com a clínica.",
  },
  {
    pergunta: "Quais cuidados a clínica oferece?",
    resposta:
      "A clínica oferece cuidados corporais, como drenagem linfática, cuidados faciais, como limpeza de pele e hidratação, e experiências de spa, como massagem relaxante.",
  },
  {
    pergunta: "Qual é a diferença entre a Drenagem Manual e a 360°?",
    resposta:
      "A Manual é uma sessão de 1 hora com movimentos leves e ritmados. A 360° dura 1 hora e 30 minutos e combina a drenagem manual com manta térmica, chá e cosméticos corporais.",
  },
];

export default function FAQ() {
  return (
    <section
      id="duvidas-frequentes"
      aria-labelledby="faq-title"
      className="border-t border-areia bg-creme py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2
            id="faq-title"
            className="font-titulo text-3xl leading-tight font-bold tracking-tight text-cafe sm:text-5xl"
          >
            Dúvidas frequentes
          </h2>

          <p className="mt-4 max-w-sm leading-relaxed text-cafe-suave">
            Saiba como funciona o agendamento e o que esperar antes da sua
            visita à clínica.
          </p>
        </div>

        <div className="space-y-3">
          {perguntas.map(({ pergunta, resposta }) => (
            <details
              key={pergunta}
              className="group rounded-2xl border border-areia bg-marfim open:border-petroleo"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-cafe [&::-webkit-details-marker]:hidden">
                {pergunta}

                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-creme text-xl text-petroleo group-open:bg-turquesa"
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
      </div>
    </section>
  );
}
