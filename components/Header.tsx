"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const links = [
  { href: "/#tratamentos", label: "Tratamentos" },
  { href: "/#clinica", label: "A clínica" },
  {
    href: "/procedimentos-esteticos/drenagem-linfatica/",
    label: "Drenagem Linfática Tradicional",
  },
  {
    href: "/procedimentos-esteticos/drenagem-linfatica-360/",
    label: "Drenagem Linfática 360°",
  },
];

const whatsappUrl = `https://wa.me/5531987546077?text=${encodeURIComponent(
  "Olá! Gostaria de saber os horários disponíveis para agendar uma sessão."
)}`;

const classeAgendar =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-petroleo px-4 text-sm font-semibold text-marfim transition-colors hover:bg-petroleo-escuro";

export default function Header() {
  const menuRef = useRef<HTMLDialogElement>(null);

  function abrirMenu() {
    const menu = menuRef.current;

    if (menu && !menu.open) {
      menu.showModal();
    }
  }

  function fecharMenu() {
    menuRef.current?.close();
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");

    function fecharAoEntrarNoDesktop(evento: MediaQueryListEvent) {
      if (evento.matches) {
        menuRef.current?.close();
      }
    }

    desktop.addEventListener("change", fecharAoEntrarNoDesktop);
    return () => {
      desktop.removeEventListener("change", fecharAoEntrarNoDesktop);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-areia bg-marfim">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:gap-6 lg:px-8">
        <Link
          href="/"
          aria-label="Clínica Camila Samara, página inicial"
          className="flex shrink-0 items-center gap-4"
        >
          <Image
            src="/logo.webp"
            alt="Clínica Camila Samara"
            width={120}
            height={84}
            className="h-14 w-auto object-contain lg:h-16"
          />

          <span className="hidden border-l border-areia pl-4 text-xs leading-relaxed text-cafe-suave xl:block">
            Santo Antônio
            <br />
            Belo Horizonte, MG
          </span>
        </Link>

        <nav
          aria-label="Menu principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap text-sm font-medium text-cafe-suave transition-colors hover:text-petroleo"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={classeAgendar}
          >
            Agendar
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            aria-label="Abrir menu"
            aria-haspopup="dialog"
            aria-controls="menu-mobile"
            onClick={abrirMenu}
            className="grid size-11 place-items-center rounded-full border border-areia text-petroleo-escuro transition-colors hover:bg-creme lg:hidden"
          >
            <span aria-hidden="true" className="grid w-5 gap-1">
              <span className="h-0.5 rounded-full bg-current" />
              <span className="h-0.5 rounded-full bg-current" />
              <span className="h-0.5 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="menu-mobile"
        aria-labelledby="menu-mobile-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(88vw,24rem)] max-w-none overflow-y-auto overscroll-contain bg-marfim p-0 text-cafe shadow-2xl backdrop:bg-[#082d28]/65"
        onClick={evento => {
          if (evento.target === evento.currentTarget) {
            fecharMenu();
          }
        }}
      >
        <div className="flex min-h-full flex-col px-5 py-6 sm:px-7">
          <div className="flex items-center justify-between gap-4 border-b border-areia pb-4">
            <h2 id="menu-mobile-title" className="text-lg font-bold">
              Menu
            </h2>

            <button
              type="button"
              aria-label="Fechar menu"
              onClick={fecharMenu}
              className="grid size-11 place-items-center rounded-full border border-areia text-2xl text-petroleo-escuro transition-colors hover:bg-creme"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav aria-label="Navegação móvel" className="mt-3">
            <ul className="divide-y divide-areia">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={fecharMenu}
                    className="flex min-h-14 items-center justify-between gap-3 py-3 font-medium text-cafe transition-colors hover:text-petroleo"
                  >
                    {label}
                    <span aria-hidden="true" className="text-petroleo">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-8">
            <p className="mb-4 text-sm text-cafe-suave">
              Santo Antônio · Belo Horizonte, MG
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={fecharMenu}
              className={`${classeAgendar} w-full`}
            >
              Agendar pelo WhatsApp
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
