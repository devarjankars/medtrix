"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WorkCard from "@/components/WorkCard";
import ProjectDetail from "@/components/ProjectDetail";
import { projects } from "@/Data/project";
import { useState, useEffect, useRef } from "react";
import { lenisInstance } from "@/components/LenisProvider";
import JsonLd from "@/components/geo/JsonLd";
import {
  generateCollectionSchema
} from "@/lib/geo/collectionSchema";
import {
  filters,
  ourWork
} from "@/Data/geo/ourWork";


const ease = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.1 },
  }),
  exit: { opacity: 0, y: -24, transition: { duration: 0.25 } },
};

const filterRow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const filterBtn = {
  hidden: { opacity: 0, y: -16, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
};

function ProjectQueryReader({ onProjectChange }) {

  const searchParams = useSearchParams();

  useEffect(() => {

    onProjectChange(
      searchParams.get("project")
    );

  }, [searchParams, onProjectChange]);

  return null;
}

function WorkPageInner({ projectId }) {

  const router = useRouter();

  const [active, setActive] = useState("COMMERCIAL SOLUTIONS");

  const scrollRowRef = useRef(null);
  const btnRefs = useRef({});

  // Scroll active button into view on mobile — left-aligned with next button peeking
  useEffect(() => {
    const row = scrollRowRef.current;
    const btn = btnRefs.current[active];
    if (!row || !btn) return;

    // Only auto-scroll on mobile (row is scrollable)
    if (row.scrollWidth <= row.clientWidth) return;

    const rowLeft = row.getBoundingClientRect().left;
    const btnLeft = btn.getBoundingClientRect().left;
    const currentScroll = row.scrollLeft;

    // Align button to ~16px from the left edge so it's fully visible
    const targetScroll = currentScroll + (btnLeft - rowLeft) - 16;

    row.scrollTo({ left: Math.max(0, targetScroll), behavior: "smooth" });
  }, [active]);

  const selectedProject = projectId
    ? projects.find((p) => p.id === projectId) ?? null
    : null;

  const scrollKey = "ourwork-scroll";

  // When returning to list, restore saved scroll position
 useEffect(() => {

  if (projectId === undefined) return;

  if (!selectedProject) {

    const saved = sessionStorage.getItem(scrollKey);

    if (saved) {

      const y = parseInt(saved, 10);

      requestAnimationFrame(() => {

        if (lenisInstance) {
          lenisInstance.scrollTo(y, {
            immediate: true
          });
        } else {
          window.scrollTo(0, y);
        }

      });

      sessionStorage.removeItem(scrollKey);
    }
  }

}, [selectedProject, projectId]);

  // Scroll to top when opening a project
  useEffect(() => {
    if (selectedProject) {
      if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
  }, [projectId]);

  function openProject(project) {
    sessionStorage.setItem(scrollKey, String(lenisInstance?.scroll ?? window.scrollY));
    router.push(`/our-work?project=${project.id}`, { scroll: false });
  }

  function goBack() {
    router.push("/our-work", { scroll: false });
  }

  // ── Detail view ────────────────────────────────────────────────────────────
  if (selectedProject) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <ProjectDetail project={selectedProject} onBack={goBack} />
      </motion.div>
    );
  }

  return (
    <section className="w-[90%] md:w-[80%] mx-auto py-4 lg:py-20">
      <JsonLd data={generateCollectionSchema(ourWork)} />

      {/* PAGE HEADING */}
      <div
            className="relative inline-block rounded-full max-w-fit p-[1px] mb-10 mt-4"
            style={{
              background:
                "linear-gradient(to right, rgba(225,37,27,0.5), transparent 43%), linear-gradient(to left, rgba(225,37,27,0.5), transparent 33%)",
            }}
          >
            <span className="inline-block text-[16px] font-bold uppercase text-[#FFF] bg-[#0c0606] px-5 py-2 rounded-full">
              our work
            </span>
          </div>
      {/* Filter row — on mobile scrolls horizontally; active button auto-aligns left */}
      <div className="relative mb-14">
        {/* Right fade mask — hints there's more to scroll on mobile */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-16 bg-gradient-to-l from-black to-transparent z-10 md:hidden" />

        <motion.div
          variants={filterRow}
          initial="hidden"
          animate="visible"
          ref={scrollRowRef}
          className="flex gap-3 flex-nowrap overflow-x-auto md:flex-wrap md:overflow-visible scrollbar-none pb-2 md:pb-0 cursor-pointer"
        >
        {filters.map((filter) => {
          const isActive = active === filter;
          const count = projects.filter(
            (p) => p.category.toUpperCase() === filter
          ).length;

          return (
            <motion.button
              key={filter}
              ref={(el) => { btnRefs.current[filter] = el; }}
              variants={filterBtn}
              onClick={() => setActive(filter)}
              whileHover={{ scale: 0.99, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className={`relative shrink-0 px-5 py-2.5 rounded-full text-sm font-medium overflow-hidden flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "text-white"
                  : "bg-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              {/* sliding red background pill */}
              {isActive && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute inset-0 rounded-full z-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #E1251B 0%, #ff4d42 100%)",
                    boxShadow: "0 0 18px rgba(225,37,27,0.45)",
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}

              {/* shimmer sweep on active */}
              {isActive && (
                <motion.span
                  className="absolute inset-0 rounded-full z-1 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.15) 50%, transparent 65%)",
                    backgroundSize: "200% 100%",
                  }}
                  animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                  transition={{
                    duration: 2.5,
                    ease: "linear",
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                />
              )}

              <span className="relative z-10">{filter === "STRATEGY AND CONSULTING" ? "STRATEGY & CONSULTING" : filter}</span>

              {/* count badge */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${filter}-${count}`}
                  className={`relative z-10 text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-zinc-700 text-[#d1d5db] "
                  }`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.25 }}
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          );
        })}
      </motion.div>
      </div>
      {/* PROJECT CARDS */}

      {filters.map(filter => {

        const isActive = active === filter;

        const categoryProjects = projects.filter(
          project =>
            project.category.toUpperCase() === filter
        );

        return (

          <div
            key={filter}
            data-work-category={filter}
            hidden={!isActive}
          >

            {categoryProjects.map((project, i) => (

              <motion.div
                key={project.id}
                data-work-project={project.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={isActive ? "visible" : "hidden"}
              >

                <WorkCard
                  project={project}
                  isActive={isActive}
                  href={`/our-work/?project=${encodeURIComponent(project.id)}`}
                  onExplore={() => openProject(project)}
                />

              </motion.div>

            ))}

          </div>

        );

      })}

    </section>
  );
}

export default function WorkPage() {

  const [projectId, setProjectId] = useState(undefined);

  return (
    <>
      <Suspense fallback={null}>

        <ProjectQueryReader
          onProjectChange={setProjectId}
        />

      </Suspense>

      <WorkPageInner
        projectId={projectId}
      />

    </>
  );
}

