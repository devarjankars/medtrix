"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import DynamicHeader from "@/components/DynamicHeader";
import { sections } from "@/Data/geo/medicalAffairs";
import MedcomServices from "../../../components/MedcomServices";



/* ── Reusable animated grid section ─────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1];

function ServiceGrid({ label, cols, items }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="py-12">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease }}
      >
        <h2 className="inline-flex rounded-full bg-[#1a1a1a] border border-white/10 px-5 py-2 text-lg font-semibold uppercase tracking-[3px] text-[#d1d5db] leading-relaxed">
          {label}
        </h2>
      </motion.div>

      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${
          cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
        }`}
      >
        {items.map((service, i) => (
          <motion.div
            key={i}
            className="group relative rounded-2xl border border-white/8 p-6 overflow-hidden transition-all duration-300 hover:border-[#E1251B]/40"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease, delay: i * 0.08 }}
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: "radial-gradient(circle at top left, rgba(225,37,27,0.07), transparent 60%)" }}
            />
            <div className="relative mb-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E1251B]/30 bg-[#E1251B]/8 p-2.5">
                <img src={service.img} alt={service.title} className="w-full h-full object-contain opacity-90" />
              </div>
            </div>
            <h3 className="relative text-white text-lg font-semibold mb-6 mt-4 leading-relaxed">{service.title}</h3>
            <div className="w-8 h-px bg-[#E1251B]/50 mb-4" />
            <ul className="relative space-y-2">
              {service.points.map((pt, idx) => (
                <li key={idx} className="text-[#d1d5db]  text-[16px] lg:text-[18px] leading-normal flex gap-2">
                  <span className="shrink-0 mt-[9px] w-1 h-1 rounded-full bg-[#E1251B]/60" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────────── */
export default function MedicalAffairs() {
  return (
    <main className="relative">
      <DynamicHeader
        tagText="MEDICAL AFFAIRS"
        title={"Scientific Rigor Meets Digital Innovation"}
        paragraphs={[
          "MedTrix is a medical communications and medical affairs partner for pharmaceutical and life sciences companies. We provide scientific content development, clinical evidence communication, publication planning, HCP engagement, patient education and medical strategy support throughout the pharmaceutical product lifecycle.",
        ]}
        desktopBg={"https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/MedicalAffairs.png"}
        mobileImg={"https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/Medical_Affairsmbl.png"}
      />
       {/* <div className="w-[90%] md:w-[80%] mx-auto pb-20">
        <MedcomServices />
      </div> */}

      <div className="w-[90%] md:w-[80%] mx-auto pb-20">
        {sections.map((s) => (
          <ServiceGrid key={s.label} label={s.label} cols={s.cols} items={s.items} />
        ))}
      </div>
    </main>
  );
}
