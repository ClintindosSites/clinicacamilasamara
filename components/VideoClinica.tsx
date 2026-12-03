"use client";

import { useEffect, useRef } from "react";

export default function VideoClinica() {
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
          // Se o navegador bloquear o autoplay, use os controles do vídeo.
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <div className="mx-auto w-fit max-w-full overflow-hidden rounded-3xl bg-petroleo-escuro shadow-[0_20px_50px_rgba(0,60,53,0.18)]">
      <video
        ref={videoRef}
        aria-label="Vídeo da Clínica Camila Samara"
        width={720}
        height={1280}
        muted
        playsInline
        controls
        preload="metadata"
        className="block h-auto max-h-[min(65svh,520px)] w-auto max-w-full object-contain"
      >
        <source src="/videos/clinica-camila-samara.mp4" type="video/mp4" />
        Seu navegador não conseguiu reproduzir o vídeo.
      </video>
    </div>
  );
}
