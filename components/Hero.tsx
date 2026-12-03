import Image from "next/image";

const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
  "Olá! Gostaria de conhecer os atendimentos da Clínica Camila Samara e consultar os horários disponíveis."
)}`;

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-petroleo-escuro text-marfim"
    >
      <Image
        src="/images/hero.webp"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-30 object-cover object-[62%_center]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(3,31,27,0.97)_0%,rgba(3,31,27,0.80)_58%,rgba(3,31,27,0.50)_100%)] md:bg-[linear-gradient(90deg,rgba(3,31,27,0.98)_0%,rgba(3,31,27,0.88)_34%,rgba(3,31,27,0.34)_69%,rgba(3,31,27,0.08)_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,150,120,0.28),transparent_65%)]"
      />

      <div className="mx-auto flex min-h-136 max-w-7xl items-center px-5 py-16 sm:px-8 lg:min-h-160 lg:py-24">
        <div className="max-w-156">
          <p className="flex items-center gap-2 text-sm font-medium text-turquesa">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-turquesa shadow-[0_0_14px_#52edbc]"
            />
            Santo Antônio · Belo Horizonte
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-titulo text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Estética e bem-estar{" "}
            <span className="text-turquesa">perto de você.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-marfim/90 sm:text-lg">
            Cuidados corporais, faciais e experiências de spa na Clínica Camila
            Samara, em Santo Antônio.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-turquesa px-6 text-sm font-semibold text-petroleo-escuro shadow-[0_10px_30px_rgba(82,237,188,0.25)] transition-colors hover:bg-marfim focus-visible:outline-turquesa"
            >
              Agendar pelo WhatsApp
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="#tratamentos"
              className="inline-flex min-h-13 items-center gap-2 px-2 text-sm font-semibold text-marfim underline-offset-4 hover:underline focus-visible:outline-turquesa"
            >
              Conhecer tratamentos
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
