"use client";

import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import WorkCard from "@/components/WorkCard";
import ProjectDetail from "@/components/ProjectDetail";
import ProjectQueryReader from "@/components/geo/ProjectQueryReader";
import JsonLd from "@/components/geo/JsonLd";

import { projects } from "@/Data/project";
import { lenisInstance } from "@/components/LenisProvider";

import {
  digitalInnovationWork
} from "@/Data/geo/ourWork";

import {
  generateCollectionSchema
} from "@/lib/geo/collectionSchema";

const CATEGORY = "DIGITAL INNOVATION";
const scrollKey = "di-ourwork-scroll";

const cardVariants = {
  hidden: { opacity: 0, y: 48 },

  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
      delay: i * 0.1
    },
  }),

  exit: {
    opacity: 0,
    y: -24,
    transition: { duration: 0.25 }
  },
};

function PageInner({ projectId }) {

  const router = useRouter();

  const filtered = projects.filter(
    (p) => p.category.toUpperCase() === CATEGORY
  );

  const selectedProject = projectId
    ? projects.find((p) => p.id === projectId) ?? null
    : null;

  // Restore previous scroll position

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

      if (lenisInstance) {
        lenisInstance.scrollTo(0, {
          immediate: true
        });
      } else {
        window.scrollTo(0, 0);
      }

    }

  }, [projectId, selectedProject]);

  function openProject(project) {

    sessionStorage.setItem(
      scrollKey,
      String(lenisInstance?.scroll ?? window.scrollY)
    );

    router.push(
      `/our-work/digital-innovation?project=${project.id}`,
      { scroll: false }
    );

  }

  function goBack() {

    router.push(
      "/our-work/digital-innovation",
      { scroll: false }
    );

  }

  // Project detail view

  if (selectedProject) {

    return (

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          ease: "easeOut"
        }}
      >

        <ProjectDetail
          project={selectedProject}
          onBack={goBack}
        />

      </motion.div>

    );
  }

  // Project listing

  return (

    <section className="w-[90%] md:w-[80%] mx-auto py-20">

      <JsonLd
        data={generateCollectionSchema(digitalInnovationWork)}
      />

      {/* PAGE HEADING */}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease: "easeOut"
        }}
        className="mb-14"
      >

        <span className="text-xs uppercase tracking-[3px] text-red-500 font-semibold">
          Our Work
        </span>

        <h1 className="text-white text-4xl md:text-5xl font-medium mt-3 leading-tight">
          Digital Innovation
        </h1>

      </motion.div>

      {/* PROJECT CARDS */}

      <AnimatePresence mode="wait">

        <motion.div key={CATEGORY}>

          {filtered.map((project, i) => (

            <motion.div
              key={project.id}
              data-work-project={project.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >

              <WorkCard
                project={project}
                href={`/our-work/digital-innovation/?project=${encodeURIComponent(project.id)}`}
                onExplore={() => openProject(project)}
              />

            </motion.div>

          ))}

        </motion.div>

      </AnimatePresence>

    </section>

  );
}

export default function DigitalInnovationWorkPage() {

  const [projectId, setProjectId] = useState(undefined);

  return (

    <>

      <Suspense fallback={null}>

        <ProjectQueryReader
          onProjectChange={setProjectId}
        />

      </Suspense>

      <PageInner projectId={projectId} />

    </>

  );
}