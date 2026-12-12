"use client";

import { useEffect, useRef, useState } from "react";

const FADE = 800;

const VIDEOS = [
  { src: "/hero-video.mp4",  position: "center 60%", brightness: 1    },
  // 04/12/2026 : Ma Target (Lorient), les 8 premières secondes coupées à la demande d'Esteban.
  { src: "/ma-target-lorient.mp4", position: "center 45%", brightness: 0.8 },
  { src: "/FinaleLDC.mp4",   position: "center 70%", brightness: 0.55 },
  { src: "/IMG_3685.mp4",    position: "center 80%", brightness: 1    },
];

// Audit du site, lot 2 (12/12/2026, C17) : avant, la 1re vidéo (1,6 Mo) était téléchargée
// dès l'ouverture de la page, même quand la section était tout en bas (/etablissements).
//   • D'abord une image fixe (affiche de la 1re vidéo, ~70 Ko) : la page s'affiche vite.
//   • Les vidéos ne se chargent qu'une fois la page chargée ET la section à l'écran.
//   • Sur mobile (ou mode économie de données) : une seule vidéo, en boucle.
//   • « Réduire les animations » activé sur le téléphone : l'image fixe seulement.
//   • Section sortie de l'écran : la vidéo se met en pause.
type Mode = "poster" | "single" | "all";

export default function LoopingVideos({ style }: { style?: React.CSSProperties }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const current = useRef(0);
  const visible = useRef(false);
  const [mode, setMode] = useState<Mode>("poster");

  // Choix du mode, une fois la page chargée et la section visible.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const small = window.matchMedia("(max-width: 767px)").matches || conn?.saveData === true;

    let loaded = document.readyState === "complete";
    const start = () => {
      if (loaded && visible.current) setMode((m) => (m === "poster" ? (small ? "single" : "all") : m));
    };
    const onLoad = () => { loaded = true; start(); };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      const v = refs.current[current.current];
      if (v) {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }
      start();
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener("load", onLoad); };
  }, []);

  // Lecture et enchaînement en fondu (mode « all ») une fois les vidéos affichées.
  useEffect(() => {
    if (mode === "poster") return;
    const els = refs.current.filter(Boolean) as HTMLVideoElement[];
    if (els.length === 0) return;

    const first = els[0];
    const fadeInFirst = () => {
      first.style.transition = `opacity ${FADE}ms ease`;
      first.style.opacity = "1";
    };
    if (first.readyState >= 2) fadeInFirst();
    else first.addEventListener("loadeddata", fadeInFirst, { once: true });
    if (visible.current) first.play().catch(() => {});

    if (mode === "single") return () => first.removeEventListener("loadeddata", fadeInFirst);

    const crossfadeTo = (nextIndex: number) => {
      const prev = els[current.current];
      const next = els[nextIndex];
      next.currentTime = 0;
      if (visible.current) next.play().catch(() => {});
      prev.style.transition = `opacity ${FADE}ms ease`;
      next.style.transition = `opacity ${FADE}ms ease`;
      prev.style.opacity = "0";
      next.style.opacity = "1";
      current.current = nextIndex;
    };
    const handlers = els.map((el, i) => {
      const handler = () => crossfadeTo((i + 1) % els.length);
      el.addEventListener("ended", handler);
      return handler;
    });
    return () => {
      els.forEach((el, i) => el.removeEventListener("ended", handlers[i]));
      first.removeEventListener("loadeddata", fadeInFirst);
    };
  }, [mode]);

  const fill: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };
  const shown = mode === "poster" ? [] : mode === "single" ? VIDEOS.slice(0, 1) : VIDEOS;

  return (
    <div ref={wrapper} aria-hidden="true" style={{ ...style, position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Image fixe affichée tout de suite (affiche de la 1re vidéo). */}
      <div
        style={{
          ...fill,
          backgroundImage: `url(${VIDEOS[0].src.replace(/\.mp4$/, ".jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: VIDEOS[0].position,
        }}
      />
      {shown.map(({ src, position, brightness }, i) => (
        <video
          key={src}
          ref={(el) => { refs.current[i] = el; }}
          muted
          playsInline
          loop={mode === "single"}
          preload={i === 0 ? "auto" : "metadata"}
          style={{
            ...fill,
            objectPosition: position,
            opacity: 0,
            filter: brightness < 1 ? `brightness(${brightness})` : undefined,
          }}
          src={src}
        />
      ))}
    </div>
  );
}
