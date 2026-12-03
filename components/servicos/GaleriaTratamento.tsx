"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { tratamentos } from "@/data/tratamento";

type SlugTratamento = (typeof tratamentos)[number]["slug"];

type Foto = {
  src: string;
  alt: string;
  legenda: string;
};

const fotosPorTratamento: Record<SlugTratamento, Foto[]> = {
  "drenagem-linfatica": [
    {
      src: "/images/drenagem-manual-01.webp",
      alt: "Profissional apoiando a perna da cliente durante o atendimento",
      legenda: "Atendimento na maca",
    },
    {
      src: "/images/drenagem-manual-02.webp",
      alt: "Profissional realizando manobras corporais na maca",
      legenda: "Cuidado corporal",
    },
    {
      src: "/images/drenagem-manual-04.webp",
      alt: "Profissional preparando gotas de óleo nas mãos durante a sessão",
      legenda: "Preparo do óleo",
    },
    {
      src: "/images/drenagem-manual-05.webp",
      alt: "Detalhe das mãos da profissional durante o atendimento corporal",
      legenda: "Detalhe do toque manual",
    },
    {
      src: "/images/drenagem-manual-06.webp",
      alt: "Profissional segurando um controle ao lado da maca",
      legenda: "Detalhe da sala de atendimento",
    },
  ],
  "drenagem-linfatica-360": [
    {
      src: "/images/drenagem-360.webp",
      alt: "Cliente deitada na maca com uma manta lilás",
      legenda: "Cliente acomodada com a manta",
    },
    {
      src: "/images/drenagem-360-02.webp",
      alt: "Profissional posicionando a manta lilás sobre a cliente",
      legenda: "Posicionamento da manta",
    },
    {
      src: "/images/drenagem-360-03.webp",
      alt: "Profissional ajustando a manta lilás antes de continuar a sessão",
      legenda: "Ajuste da manta térmica",
    },
    {
      src: "/images/camila-samara-02.webp",
      alt: "Camila preparando gotas de óleo nas mãos",
      legenda: "Preparo para o atendimento",
    },
  ],
};

const classeSeta =
  "grid size-11 place-items-center rounded-full border border-petroleo text-xl text-petroleo transition-colors hover:bg-petroleo hover:text-marfim";

export default function GaleriaTratamento({ slug }: { slug: SlugTratamento }) {
  const tituloId = useId();
  const carrosselId = useId();
  const carrosselRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [fotoAberta, setFotoAberta] = useState<Foto | null>(null);

  function moverCarrossel(direcao: -1 | 1) {
    const carrossel = carrosselRef.current;
    const primeiraFoto = carrossel?.children.item(0);
    const segundaFoto = carrossel?.children.item(1);

    if (!carrossel || !primeiraFoto || !segundaFoto) return;

    const passo =
      segundaFoto.getBoundingClientRect().left -
      primeiraFoto.getBoundingClientRect().left;

    carrossel.scrollBy({ left: passo * direcao });
  }

  function abrirFoto(foto: Foto) {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    setFotoAberta(foto);
    dialog.showModal();
  }

  return (
    <div className="min-w-0 border-t border-areia pt-6 md:col-span-2">
      <div className="mx-auto max-w-[46rem]">
        <div className="flex items-center justify-between gap-3">
          <h3 id={tituloId} className="font-titulo text-xl font-bold text-cafe">
            Fotos do atendimento
          </h3>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Rolar para a foto anterior"
              aria-controls={carrosselId}
              onClick={() => moverCarrossel(-1)}
              className={classeSeta}
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              aria-label="Rolar para a próxima foto"
              aria-controls={carrosselId}
              onClick={() => moverCarrossel(1)}
              className={classeSeta}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul
          ref={carrosselRef}
          id={carrosselId}
          aria-labelledby={tituloId}
          tabIndex={0}
          className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 motion-safe:scroll-smooth sm:gap-4"
        >
          {fotosPorTratamento[slug].map(foto => (
            <li key={foto.src} className="w-[43%] max-w-52 shrink-0 snap-start">
              <button
                type="button"
                aria-label={`Ampliar foto: ${foto.legenda}`}
                aria-haspopup="dialog"
                onClick={() => abrirFoto(foto)}
                className="group block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl border border-areia bg-creme text-left focus-visible:outline-offset-[-3px]"
              >
                <span className="relative block aspect-[4/5] overflow-hidden">
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    sizes="(max-width: 480px) 43vw, 208px"
                    className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                  />
                </span>

                <span className="block px-3 py-2.5 text-xs font-semibold text-cafe sm:text-sm">
                  {foto.legenda}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Foto ampliada do atendimento"
        onClose={() => setFotoAberta(null)}
        onClick={evento => {
          if (evento.target === evento.currentTarget) {
            evento.currentTarget.close();
          }
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(92vw,38rem)] max-w-none overflow-y-auto rounded-2xl bg-marfim p-3 text-cafe backdrop:bg-black/75 sm:p-4"
      >
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{fotoAberta?.legenda}</p>

            <button
              type="button"
              aria-label="Fechar foto ampliada"
              onClick={() => dialogRef.current?.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-areia text-2xl text-petroleo hover:bg-creme"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {fotoAberta && (
            <div className="relative h-[min(72dvh,42rem)]">
              <Image
                src={fotoAberta.src}
                alt={fotoAberta.alt}
                fill
                sizes="(max-width: 639px) 92vw, 608px"
                className="object-contain"
              />
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
