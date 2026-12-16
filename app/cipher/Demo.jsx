"use client";

import styles from "./Demo.module.css";
import { useEffect, useRef, useState } from "react";
import { pauseLenis, resumeLenis } from "@/components/LenisProvider";

const imageRoot = "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/";
const capabilityVideos = {
  Storyboard: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/video/Cipher_Storyboard_Video_Ver_0.04.mp4",
  Email: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/video/Cipher_Email_0.06.mp4",
  Banner: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/video/Cipher%20Banner_Video_ver_0.03.mp4",
  Video: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/video/Cipher_Video.mp4",
};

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
      src={src}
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
        className={`${styles.glass} fixed inset-0 m-auto h-[80dvh] w-[80vw] overflow-visible text-white`}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <button type="button" aria-label="Close video" className="absolute right-0 bottom-full z-10 grid size-10 cursor-pointer place-items-center rounded-full border border-white/25 bg-white/15 text-3xl backdrop-blur-md hover:bg-white/25" onClick={() => dialog.current.close()}>×</button>
        {open && <Player hero src="/cipher/overview.mp4" name="Overview" onDismiss={() => dialog.current.close()} />}
      </dialog>
    </div>
  );
}

export function CapabilityDemo({ product, children }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative">
      {playing ? (
        <div className={`${styles.glass} aspect-video overflow-hidden`}>
          <Player src={capabilityVideos[product.name]} name={product.name} onDismiss={() => setPlaying(false)} />
        </div>
      ) : (
        <Poster name={product.name} fallback={product.image} onPlay={() => setPlaying(true)} />
      )}
      <a
        href={capabilityVideos[product.name]}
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
