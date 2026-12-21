"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  tabs,
  tabContent,
  engageItems,
  educateItems
} from "@/Data/geo/commercialSolutions";

/* ── Autoplay video that restarts when it becomes the active tab ─────────── */
function TabVideo({ src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      className="w-full h-full object-cover"
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
    />
  );
}

/* ── Main component ──────────────────────────────────────────────────────── */
export default function CapabilitiesSection() {
  const [active, setActive] = useState("Experiences");
  const sectionRef = useRef(null);
  const [sectionInView, setSectionInView] = useState(false);

  /* Auto-trigger Experience video when section scrolls into view */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setSectionInView(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);


  return (
    <section ref={sectionRef} className="bg-black">
      <div className="mx-auto relative pb-14 md:20">

        {/* Header pill */}
        <span className="inline-flex rounded-full mb-8 bg-[#1a1a1a] border border-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-white/70">
          Our capabilities include
        </span>

      

        {/* Tab bar */}
        <div className="border border-[#222] rounded-2xl md:rounded-full  bg-[#232121] p-2 flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-6 py-3 rounded-full  border-gray-700 md:border-none border-[1px] border cursor-pointer whitespace-nowrap text-sm font-medium transition-all duration-200 ${
                active === tab
                  ? "bg-[#E1251B] text-white shadow-[0_0_14px_rgba(225,37,27,0.4)]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content panels */}
        {tabs.map((tab, index) => {

          const content = tabContent[tab];

          const isActive = active === tab;

          return (

            <div
              key={tab}
              id={`capability-panel-${index}`}
              hidden={!isActive}
            >

              <motion.div
                initial={false}
                animate={
                  isActive
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 12 }
                }
                transition={{
                  duration: 0.28,
                  ease: "easeOut"
                }}
                className="bg-[#111] rounded-none lg:rounded-[26px] border border-[#1F1F1F] overflow-hidden"
              >

                {/* Media area - active tab only */}
                {isActive && (
                  <div className="relative w-full aspect-video bg-black">

                    {content.mediaType === "video" ? (

                      <TabVideo
                        key={content.mediaSrc}
                        src={content.mediaSrc}
                      />

                    ) : (

                      <Image
                        key={content.mediaSrc}
                        src={content.mediaSrc}
                        alt={content.headline}
                        fill
                        className="object-contain"
                        sizes="100vw"
                        unoptimized
                      />

                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  </div>
                )}

                {/* Text content */}
                <div className="px-3 md:px-16 py-4">

                  <h2 className="text-white text-2xl lg:text-3xl font-medium mb-3">
                    {content.headline}
                  </h2>

                  <p className="text-gray-400 text-base lg:text-lg leading-relaxed mb-8">
                    {content.desc}
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">

                    {content.points.map((pt, i) => (

                      <div key={i} className="flex flex-col gap-2">

                        <div className="text-[#E1251B] text-5xl font-bold mb-2">
                          {String(i + 1).padStart(2, "0")}
                        </div>

                        <h3 className="text-white text-xl font-semibold leading-snug">
                          {pt.title}
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed max-w-[70%]">
                          {pt.desc}
                        </p>

                      </div>

                    ))}

                  </div>

                  {content.caseStudy && (

                    <Link
                      href={content.caseStudy.href}
                      className="inline-flex items-center gap-2 mt-8 text-[#E1251B] text-sm font-semibold hover:underline underline-offset-4 transition-all"
                    >

                      {content.caseStudy.label}

                    </Link>

                  )}

                </div>

              </motion.div>

            </div>

          );

        })}

        <Glow />
      </div>

      {/* ENGAGE section */}
      <SectionGrid
        label="ENGAGE"
        title="High-impact engagement assets across all channels"
        items={engageItems}
        cols={3}
        button="Explore Our Omnichannel Catalyst"
        link={"/cipher"}
      />

      {/* EDUCATE section */}
      <SectionGrid
        label="EDUCATE"
        title="Scalable learning and engagement solutions that enable effective knowledge transfer and HCP engagement"
        items={educateItems}
        cols={2}
        button="Explore Modulife Expert for Nestlé Health Science"
        link={"/our-work?project=nhsc-modulife-training&from=%2Fservices%2FCommercial_Solutions"}
      />
    </section>
  );
}

/* ── Reusable image-card grid section ────────────────────────────────────── */
function SectionGrid({ label, title, items, cols, button, link }) {
  return (
    <div className="relative lg:py-24 py-16">
      <motion.h2
        className="inline-flex rounded-full mb-8 bg-[#1a1a1a] border border-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-white/70"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {label}
      </motion.h2>

      <motion.p
        className="text-white mb-10 text-xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      >
        {title}
      </motion.p>

      <div className={`grid gap-8 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            className="relative rounded-none lg:rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
          >
            <div className="relative w-full ">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-auto block"
              />
              {/* Gradient overlay covering bottom ~50% of image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              {/* Text overlaid on the image bottom */}
              <div className="absolute bottom-10 left-0 right-0 px-7 py-5">
                <h3 className="text-white text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-[#d1d5db] text-[16px] text-[17px]">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {button && (
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {link ? (
            <Link href={link}>
              <ShimmerButton label={button} />
            </Link>
          ) : (
            <ShimmerButton label={button} />
          )}
        </motion.div>
      )}

      <Glow />
    </div>
  );
}

/* ── Shimmer CTA button ──────────────────────────────────────────────────── */
function ShimmerButton({ label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      className="relative inline-flex w-fit items-center gap-2 px-8 py-4 rounded-full text-white font-medium overflow-hidden cursor-pointer"
      style={{
        background: "linear-gradient(135deg, #E1251B 0%, #ff4d42 100%)",
        boxShadow: "0 0 18px rgba(225,37,27,0.45)",
      }}
    >
      <motion.span
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.15) 50%, transparent 65%)",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
        transition={{ duration: 2.5, ease: "linear", repeat: Infinity, repeatDelay: 1.5 }}
      />
      <span className="relative z-10 text-sm">{label}</span>
    </motion.div>
  );
}

/* ── Red glow divider ────────────────────────────────────────────────────── */
function Glow() {
  return (
    <div
      className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-10 rounded-full"
      style={{ background: "radial-gradient(ellipse at bottom, rgba(225,37,27,.3) 0%, transparent 60%)" }}
    />
  );
}
