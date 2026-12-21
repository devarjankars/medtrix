"use client";

import {
  useRef,
  Suspense,
  useEffect,
  useState
} from "react";

import { useRouter, useSearchParams } from "next/navigation";
import { motion, useInView, AnimatePresence } from "framer-motion";
import DynamicHeader from "@/components/DynamicHeader";
import ProjectDetail from "@/components/ProjectDetail";
import { digitalProjects } from "@/Data/geo/digitalInnovation";
import { lenisInstance } from "@/components/LenisProvider";

const scrollKey = "di-services-scroll";

const ease = [0.22, 1, 0.36, 1];

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05
    },
  },
};

const cardItem = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease
    },
  },
};

const strategyParagraphs = [
  "At MedTrix, innovation means solving real healthcare challenges through meaningful digital experiences. We develop healthcare digital innovation solutions, including medical augmented and virtual reality experiences, interactive 3D anatomy applications, scientific data visualization, digital medical education platforms and AI-assisted content creation.",

  "Our strongest partnerships with pharmaceutical companies have been built through innovative solutions to achieve unique objectives and address challenges specific to a particular client or set of circumstances.",
];

/* ── Query parameter reader ── */

function ProjectQueryReader({ onProjectChange }) {

  const searchParams = useSearchParams();

  useEffect(() => {

    onProjectChange(
      searchParams.get("project")
    );

  }, [searchParams, onProjectChange]);

  return null;
}

/* ── Digital Innovation page content ── */

function DigitalInnovationInner({ projectId }) {

  const router = useRouter();

  const gridRef = useRef(null);

  const gridInView = useInView(gridRef, {
    once: true,
    amount: 0.1
  });

  const pillRef = useRef(null);

  const pillInView = useInView(pillRef, {
    once: true,
    amount: 0.5
  });

  const selectedProject = projectId
    ? digitalProjects.find(
        (p) => p.id === projectId
      ) ?? null
    : null;

  /* ── Restore scroll position ── */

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

  /* ── Scroll to top when opening project ── */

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

  }, [projectId]);

  /* ── Open project ── */

  function openProject(project) {

    sessionStorage.setItem(
      scrollKey,
      String(lenisInstance?.scroll ?? window.scrollY)
    );

    router.push(
      `/services/digital-innovation?project=${project.id}`,
      { scroll: false }
    );

  }

  /* ── Return to list ── */

  function goBack() {

    router.push(
      "/services/digital-innovation",
      { scroll: false }
    );

  }

  /* ── Project detail view ── */

  if (selectedProject) {

    return (

      <motion.div
        initial={{
          opacity: 0,
          y: 30
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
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

  /* ── Main list view ── */

  return (

    <main className="relative min-h-screen">

      <DynamicHeader
        tagText="DIGITAL INNOVATION"
        title="Innovation That Creates Meaningful Impact"
        paragraphs={strategyParagraphs}
        desktopBg={
          "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/dibgdesk.jpg"
        }
        mobileImg={
          "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/dimobi.png"
        }
      />

      <section className="relative bg-black py-5 md:py-12 md:px-0 overflow-hidden w-[90%] md:w-[80%] mx-auto">

        <div className="mb-10">

          {/* ── Section heading ── */}

          <motion.div
            ref={pillRef}
            className="mb-9 md:12"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={
              pillInView
                ? { opacity: 1, y: 0 }
                : {}
            }
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1]
            }}
          >

            <motion.h2
              className="relative inline-flex px-4 py-3 rounded-full text-white tracking-[4px] text-xs md:text-sm font-bold uppercase border border-[#2A2525] overflow-hidden"

              style={{
                background:
                  "linear-gradient(to right, rgba(255,255,255,0.2), rgba(0,0,0,0.4))"
              }}

              animate={
                pillInView
                  ? {
                      borderColor: [
                        "rgba(42,37,37,1)",
                        "rgba(225,37,27,0.5)",
                        "rgba(42,37,37,1)"
                      ]
                    }
                  : {}
              }

              transition={{
                duration: 2,
                ease: "easeInOut",
                delay: 0.5,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >

              {/* Shimmer sweep */}

              <motion.span
                className="absolute inset-0 pointer-events-none"

                style={{
                  background:
                    "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)"
                }}

                initial={{
                  x: "-100%"
                }}

                animate={
                  pillInView
                    ? { x: "200%" }
                    : {}
                }

                transition={{
                  duration: 0.9,
                  ease: "easeInOut",
                  delay: 0.3
                }}
              />

              EXPLORE OUR INNOVATION CASE STUDIES

            </motion.h2>

          </motion.div>

          {/* ── Case study cards grid ── */}

          <motion.div
            ref={gridRef}

            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 w-full"

            variants={cardContainer}

            initial="hidden"

            animate={
              gridInView
                ? "visible"
                : "hidden"
            }
          >

            <AnimatePresence>

              {digitalProjects.map((project) => (

                <motion.a
                  key={project.id}

                  href={`/services/digital-innovation/?project=${encodeURIComponent(project.id)}`}

                  variants={cardItem}

                  className="block bg-[#141414] border border-[#2C2C2C] rounded-2xl overflow-hidden transition-colors duration-300 cursor-pointer"

                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 24
                  }}

                  onClick={(event) => {

                    if (
                      event.defaultPrevented ||
                      event.button !== 0 ||
                      event.ctrlKey ||
                      event.metaKey ||
                      event.shiftKey ||
                      event.altKey
                    ) {
                      return;
                    }

                    event.preventDefault();

                    openProject(project);

                  }}
                >

                  {/* Project image */}

                  <div className="p-4 pb-0">

                    <img
                      src={project.imgforfiltersection}
                      alt={project.title}
                      className="w-full h-70 object-cover rounded-2xl hover:scale-105 transition-transform duration-300"
                    />

                  </div>

                  {/* Project heading */}

                  <div className="p-6">

                    <h3 className="text-white text-[22px] font-medium leading-snug">

                      {project.cardTitle || project.title}

                    </h3>

                  </div>

                </motion.a>

              ))}

            </AnimatePresence>

          </motion.div>

        </div>

        {/* ── Bottom glow ── */}

        <motion.div
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-10 rounded-full"

          initial={{
            opacity: 0,
            scaleX: 0.4
          }}

          whileInView={{
            opacity: 1,
            scaleX: 1
          }}

          viewport={{
            once: true
          }}

          transition={{
            duration: 1.2,
            ease
          }}

          style={{
            background:
              "radial-gradient(ellipse at bottom, rgba(225,37,27,.3) 0%, transparent 60%)"
          }}
        />

      </section>

    </main>

  );

}

/* ── Main page export ── */

export default function Page() {

  const [projectId, setProjectId] = useState(undefined);

  return (

    <>

      <Suspense fallback={null}>

        <ProjectQueryReader
          onProjectChange={setProjectId}
        />

      </Suspense>

      <DigitalInnovationInner
        projectId={projectId}
      />

    </>

  );

}