"use client";

import styles from "./Demo.module.css";
import { useEffect, useRef, useState } from "react";
import { lenisInstance, pauseLenis, resumeLenis } from "@/components/LenisProvider";

const imageRoot = "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/";
const videoRoot = imageRoot + "video/";
const videos = {
  Overview: videoRoot + "Cipher Identity Video_ver-0.01.mp4",
  Storyboard: videoRoot + "Cipher_Storyboard_Video_Ver_0.04.mp4",
  Email: videoRoot + "Cipher_Email_0.06.mp4",
  Banner: videoRoot + "20Banner_Video_ver_0.03.mp4",
  Video: videoRoot + "Cipher_Video.mp4",
};
const posters = {
  Overview: { desktop: imageRoot + "cipherDesk_v5.png", mobile: imageRoot + "cipherDesk_v5.png" },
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
      className={`${styles.poster} relative grid w-full cursor-pointer place-items-center overflow-hidden rounded-xl bg-[#080909] focus-visible:outline-2 focus-visible:outline-white ${hero ? "aspect-video" : "aspect-[1.6] lg:aspect-[2]"}`}
    >
      <picture className={`absolute inset-0 ${hero ? "" : styles.sweep}`}>
        {!useFallback && <source media="(max-width: 1023px)" srcSet={mobile} />}
        <img
          src={useFallback ? fallback : desktop}
          alt=""
          onError={() => setUseFallback(true)}
          className={`size-full object-cover ${hero ? "object-right" : "lg:object-contain"}`}
        />
      </picture>
      <span className={`relative grid aspect-square place-items-center rounded-full bg-[#ff3034] ${styles.play} ${hero ? "w-1/5" : "w-1/5 lg:w-[11%]"}`}>
        <svg className="w-1/2" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M6 4 Q6 1 9 3 L21 11 Q22 12 21 13 L9 21 Q6 23 6 20 Z" />
        </svg>
      </span>
      
    </button>
  );
}

function Player({ name, src, onDismiss, hero }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div role="alert" className="grid h-full place-content-center gap-3 rounded-xl bg-black p-2 text-center text-sm sm:text-base">
      <p>Couldn’t play the {name} demo.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <button type="button" className="underline" onClick={() => setFailed(false)}>Retry</button>
        <button type="button" className="underline" onClick={onDismiss}>{hero ? "Close" : "Back to thumbnail"}</button>
      </div>
    </div>
  ) : (
    <video
      src={src ?? videos[name] ?? `/cipher/${name.toLowerCase()}.mp4`}
      aria-label={`CIPHER ${name} demo`}
      className="block size-full rounded-xl bg-black object-contain"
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
      <Poster hero name="Overview" fallback="https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/cipherDesk_v5.png" onPlay={showDemo} />
      <dialog
        ref={dialog}
        aria-label="CIPHER overview"
        className={`${styles.glass} ${styles.modal} fixed inset-0 m-auto text-white`}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <div className="flex h-12 items-center justify-between px-1">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em]">
            <span className="size-2 rounded-full bg-[#ff4145] shadow-[0_0_12px_#ff3034]" />
            CIPHER OVERVIEW
          </span>
          <button type="button" aria-label="Close video" className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/25 bg-white/10 transition-colors hover:bg-white/25" onClick={() => dialog.current.close()}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="aspect-video">
          {open && <Player hero name="Overview" onDismiss={() => dialog.current.close()} />}
        </div>
      </dialog>
    </div>
  );
}

export function CapabilityDemo({ product, children }) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef(null);

  useEffect(() => {
    if (!playing) return;
    const player = frame.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Center below the fixed navigation after the poster changes size.
    const top = (window.innerHeight + 80 - player.offsetHeight) / 2;
    lenisInstance?.resize();
    window.scrollBy({ top: player.getBoundingClientRect().top - top, behavior: reduced ? "instant" : "smooth" });
  }, [playing]);

  return (
    <div className="relative">
      {playing ? (
        <div ref={frame} className={`${styles.glass} ${styles.inlinePlayer}`}>
          <Player src={videos[product.name]} name={product.name} onDismiss={() => setPlaying(false)} />
        </div>
      ) : (
        <Poster name={product.name} fallback={product.image} onPlay={() => setPlaying(true)} />
      )}
      <a
        href={videos[product.name]}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm text-neutral-300 underline underline-offset-4 hover:text-white"
      >
        Open {product.name} video in a new tab
      </a>
      <div className="pt-5 lg:sr-only">
        {children}
      </div>
    </div>
  );
}
