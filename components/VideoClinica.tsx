"use client";

import { useEffect, useRef } from "react";

type VideoClinicaProps = {
  src?: string;
  titulo?: string;
  largura?: number;
  altura?: number;
};

export default function VideoClinica({
  src = "/videos/clinica-camila-samara.mp4",
  titulo = "Vídeo da Clínica Camila Samara",
  largura = 720,
  altura = 1280,
}: VideoClinicaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (
      !video ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5) {
          video.pause();
          return;
        }

        if (video.ended) return;

        video.play().catch(() => {
          // Os controles continuam disponíveis se o autoplay for bloqueado.
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-3xl bg-petroleo-escuro shadow-[0_20px_50px_rgba(0,60,53,0.18)]">
      <video
        ref={videoRef}
        src={src}
        aria-label={titulo}
        width={largura}
        height={altura}
        muted
        playsInline
        controls
        preload="metadata"
        className="block h-auto w-full object-contain"
      >
        Seu navegador não conseguiu reproduzir o vídeo.
      </video>
    </div>
  );
}
