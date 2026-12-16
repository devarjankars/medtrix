"use client";

import { useEffect, useRef, useState } from "react";
import { pauseLenis, resumeLenis } from "@/components/LenisProvider";

const imageRoot = "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/";
const posters = {
  Overview: { desktop: "/cipher/overview.webp", mobile: "/cipher/overview-mobile.webp" },
  Storyboard: { desktop: imageRoot + "Storyboard_V2.png", mobile: imageRoot + "StoryboardMblv2.png" },
  Email: { desktop: imageRoot + "Email_V2.png", mobile: imageRoot + "EmailMblv2.png" },
  Banner: { desktop: imageRoot + "Banner_V2.png", mobile: imageRoot + "bannerMblv2.png" },
  Video: { desktop: imageRoot + "Video_V2.png", mobile: imageRoot + "videoMblv2.png" },
};

function Poster({ name, fallback, onPlay, hero }) {
  const [useFallback, setUseFallback] = useState(false);
  const { desktop, mobile } = posters[name];

  return (
    <button
      type="button"
      aria-label={`Play CIPHER ${name} demo`}
      aria-haspopup={hero ? "dialog" : undefined}
      onClick={onPlay}
      className={`group relative grid w-full cursor-pointer place-items-center overflow-hidden rounded-xl bg-[#080909] focus-visible:outline-2 focus-visible:outline-white ${hero ? "aspect-video" : "aspect-[1.6] lg:aspect-[2]"}`}
    >
      <picture className="absolute inset-0">
        {!useFallback && <source media="(max-width: 1023px)" srcSet={mobile} />}
        <img
          src={useFallback ? fallback : desktop}
          alt=""
          onError={() => setUseFallback(true)}
          className={`size-full object-cover ${hero ? "object-right" : "brightness-[.28]"}`}
        />
      </picture>
      {!hero && <span className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/20" />}
      <span className={`relative grid aspect-square place-items-center rounded-full bg-[#ff3034] shadow-[0_0_24px_#ff303466] transition-transform group-hover:scale-105 ${hero ? "w-1/5" : "w-1/5 lg:w-[11%]"}`}>
        <svg className="w-1/2" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M6 4 Q6 1 9 3 L21 11 Q22 12 21 13 L9 21 Q6 23 6 20 Z" />
        </svg>
      </span>
      {hero && (
        <span className="absolute bottom-[5%] left-[3%] flex items-center gap-2 rounded-lg bg-neutral-800/85 px-3 py-2 text-xs font-semibold tracking-wider">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="6" width="14" height="12" rx="2" /><path d="M16 10l6-4v12l-6-4" />
          </svg>
          CIPHER DEMO · 2 MIN
        </span>
      )}
    </button>
  );
}

function Player({ name, onDismiss, hero }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div role="alert" className="grid h-full place-content-center gap-4 bg-black p-4 text-center">
      This demo is currently unavailable.
      <button className="underline" onClick={onDismiss}>{hero ? "Close" : "Back to thumbnail"}</button>
    </div>
  ) : (
    <video
      src={`/cipher/${name.toLowerCase()}.mp4`}
      aria-label={`CIPHER ${name} demo`}
      className="block size-full bg-black object-contain"
      autoPlay controls playsInline
      onError={() => setFailed(true)}
      onEnded={hero ? undefined : onDismiss}
    />
  );
}

export function HeaderDemo() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    pauseLenis();
    return () => {
      document.documentElement.style.overflow = previous;
      resumeLenis();
    };
  }, [open]);

  function showDemo() {
    document.querySelector("#product-panel video")?.pause();
    dialog.current.showModal();
    setOpen(true);
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-[#11151c] p-2.5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:p-4">
      <Poster hero name="Overview" fallback="https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/FullSizeBanner.png" onPlay={showDemo} />
      <dialog
        ref={dialog}
        aria-label="CIPHER overview"
        className="fixed inset-0 m-auto h-[80dvh] w-[80vw] overflow-visible bg-black text-white backdrop:bg-black/90"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <button type="button" aria-label="Close video" className="absolute right-0 bottom-full z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-neutral-800 text-3xl" onClick={() => dialog.current.close()}>×</button>
        {open && <Player hero name="Overview" onDismiss={() => dialog.current.close()} />}
      </dialog>
    </div>
  );
}

export function CapabilityDemo({ product, children }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative">
      {playing ? (
        <div className="aspect-video overflow-hidden rounded-xl">
          <Player name={product.name} onDismiss={() => setPlaying(false)} />
        </div>
      ) : (
        <Poster name={product.name} fallback={product.image} onPlay={() => setPlaying(true)} />
      )}
      <div className={`pt-5 ${playing ? "" : "pointer-events-none lg:absolute lg:top-1/2 lg:left-[4%] lg:w-[38%] lg:-translate-y-1/2 lg:pt-0"}`}>
        {children}
      </div>
    </div>
  );
}
