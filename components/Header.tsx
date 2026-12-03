import Image from "next/image";
import Link from "next/link";

const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
  "Olá! Gostaria de saber os horários disponíveis para agendar uma sessão."
)}`;

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-areia bg-marfim">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-2 sm:px-6 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Link
          href="/"
          aria-label="Clínica Camila Samara, página inicial"
          className="flex w-fit items-center gap-4"
        >
          <Image
            src="/logo.webp"
            alt="Clínica Camila Samara"
            width={120}
            height={84}
            className="h-14 w-auto object-contain md:h-16"
          />

          <span className="hidden border-l border-areia pl-4 text-xs leading-relaxed text-cafe-suave lg:block">
            Santo Antônio
            <br />
            Belo Horizonte, MG
          </span>
        </Link>

        <nav
          aria-label="Menu principal"
          className="col-span-2 row-start-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-areia py-2 text-sm font-medium md:col-span-1 md:col-start-2 md:row-start-1 md:border-t-0 md:py-0 lg:gap-x-6"
        >
          <Link
            href="/#tratamentos"
            className="whitespace-nowrap text-cafe-suave transition-colors hover:text-petroleo"
          >
            Tratamentos
          </Link>

          <Link
            href="/#clinica"
            className="whitespace-nowrap text-cafe-suave transition-colors hover:text-petroleo"
          >
            A clínica
          </Link>

          <Link
            href="/procedimentos-esteticos/drenagem-linfatica/"
            className="whitespace-nowrap text-cafe-suave transition-colors hover:text-petroleo"
          >
            Drenagem Manual
          </Link>

          <Link
            href="/procedimentos-esteticos/drenagem-linfatica-360/"
            className="whitespace-nowrap text-cafe-suave transition-colors hover:text-petroleo"
          >
            Drenagem 360°
          </Link>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-start-2 row-start-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-petroleo px-4 text-sm font-semibold text-marfim transition-colors hover:bg-petroleo-escuro md:col-start-3 md:justify-self-end md:px-5"
        >
          Agendar
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
