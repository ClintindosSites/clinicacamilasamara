const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
  "Olá! Gostaria de consultar os horários disponíveis para uma sessão de drenagem linfática."
)}`;

export default function Agendamento() {
  return (
    <section
      aria-labelledby="agendamento-title"
      className="bg-petroleo-escuro text-marfim"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-[1fr_auto] md:gap-12 lg:px-8">
        <div>
          <h2
            id="agendamento-title"
            className="font-titulo text-3xl leading-tight tracking-tight sm:text-5xl"
          >
            Agende sua sessão de drenagem
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-marfim/85">
            Fale com a Clínica Camila Samara para tirar dúvidas sobre a Drenagem
            Manual ou a 360° e consultar os horários disponíveis.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-marfim px-5 text-sm font-semibold text-petroleo-escuro transition-colors hover:bg-areia focus-visible:outline-marfim"
        >
          Agendar pelo WhatsApp
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
