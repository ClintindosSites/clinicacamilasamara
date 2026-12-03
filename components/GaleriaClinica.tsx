"use client";

import Image from "next/image";
import { useRef } from "react";

const fotos = [
  ["equipe-camila-samara.webp", "Camila Samara com duas integrantes da equipe"],
  ["camila-samara-01.webp", "Camila Samara sorrindo na entrada de uma sala"],
  ["drenagem-manual-02.webp", "Profissional durante um atendimento na maca"],
  ["drenagem-manual-03.webp", "Aplicação de óleo corporal durante a sessão"],
  ["camila-samara-02.webp", "Profissional preparando óleo nas mãos"],
  [
    "drenagem-manual-01.webp",
    "Profissional segurando a perna da cliente durante o atendimento",
  ],
  ["drenagem-manual-04.webp", "Óleo sendo preparado ao lado da maca"],
  ["drenagem-manual-05.webp", "Detalhe do toque manual durante o atendimento"],
  ["drenagem-manual-06.webp", "Controle do equipamento na sala de atendimento"],
  ["drenagem-360.webp", "Cliente sobre a maca com a manta lilás"],
  ["drenagem-360-02.webp", "Profissional ajustando a manta térmica"],
  ["drenagem-360-03.webp", "Preparo da manta lilás durante a sessão"],
] as const;

const classeSeta =
  "grid size-11 place-items-center rounded-full border border-petroleo text-xl text-petroleo transition-colors hover:bg-petroleo hover:text-marfim";

export default function GaleriaClinica() {
  const faixaRef = useRef<HTMLUListElement>(null);

  function moverFoto(direcao: -1 | 1) {
    const faixa = faixaRef.current;
    const primeiro = faixa?.children.item(0);
    const segundo = faixa?.children.item(1);

    if (!faixa || !primeiro || !segundo) return;

    const passo =
      segundo.getBoundingClientRect().left -
      primeiro.getBoundingClientRect().left;

    faixa.scrollBy({ left: passo * direcao });
  }

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="border-t border-areia bg-marfim py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="galeria-title"
              className="font-titulo text-3xl font-bold tracking-tight text-cafe sm:text-5xl"
            >
              Por dentro da clínica
            </h2>

            <p className="mt-2 text-sm text-cafe-suave sm:text-base">
              Conheça a equipe e veja de perto os atendimentos.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Foto anterior"
              aria-controls="fotos-clinica"
              onClick={() => moverFoto(-1)}
              className={classeSeta}
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              aria-label="Próxima foto"
              aria-controls="fotos-clinica"
              onClick={() => moverFoto(1)}
              className={classeSeta}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul
          ref={faixaRef}
          id="fotos-clinica"
          aria-label="Fotos da equipe e dos atendimentos"
          tabIndex={0}
          className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 motion-safe:scroll-smooth sm:gap-4"
        >
          {fotos.map(([arquivo, alt]) => (
            <li
              key={arquivo}
              className="relative aspect-2/3 w-[43%] max-w-48 shrink-0 snap-start overflow-hidden rounded-2xl bg-areia"
            >
              <Image
                src={`/images/${arquivo}`}
                alt={alt}
                fill
                sizes="(max-width: 480px) 43vw, 192px"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
