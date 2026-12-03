import Image from "next/image";
import Link from "next/link";
import { tratamentos } from "@/data/tratamento";

const endereco = "Rua Benvinda de Carvalho, 239, sala 202";
const localizacao = "Santo Antônio, Belo Horizonte – MG";

const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${endereco}, ${localizacao}`
)}`;

const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
  "Olá! Gostaria de informações sobre os atendimentos da Clínica Camila Samara."
)}`;

const linkClass =
  "text-sm text-cafe-suave underline-offset-4 transition-colors hover:text-petroleo hover:underline";

export default function Footer() {
  return (
    <footer className="border-t border-areia bg-marfim bg-[radial-gradient(ellipse_at_top_right,#d6f5e9_0%,transparent_60%)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/logo.webp"
                alt="Clínica Camila Samara — página inicial"
                width={160}
                height={112}
                className="h-24 w-auto object-contain"
              />
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cafe-suave">
              Cuidados corporais, faciais e experiências de spa em Santo
              Antônio, Belo Horizonte.
            </p>
          </div>

          <nav aria-labelledby="footer-clinica">
            <p id="footer-clinica" className="font-bold text-cafe">
              A clínica
            </p>

            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/#o-que-fazemos" className={linkClass}>
                  O que fazemos
                </Link>
              </li>
              <li>
                <Link href="/#clinica" className={linkClass}>
                  Conheça o espaço
                </Link>
              </li>
              <li>
                <Link href="/#duvidas-frequentes" className={linkClass}>
                  Dúvidas frequentes
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-tratamentos">
            <p id="footer-tratamentos" className="font-bold text-cafe">
              Tratamentos
            </p>

            <ul className="mt-4 space-y-3">
              {tratamentos.map(({ slug, nome }) => (
                <li key={slug}>
                  <Link href={`/produto/${slug}/`} className={linkClass}>
                    {nome}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-bold text-cafe">Localização e contato</p>

            <address className="mt-4 leading-relaxed not-italic">
              <a
                href={mapaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {endereco}
                <br />
                {localizacao}
                <span aria-hidden="true"> ↗</span>
              </a>
            </address>

            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp · (31) 98754-6077
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/milasamsouza/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram · @milasamsouza
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-areia py-5 text-xs text-cafe-suave">
          <p>© Clínica Camila Samara. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
