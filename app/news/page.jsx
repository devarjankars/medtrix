"use client";

import {
  useState,
  useEffect,
  useRef,
  Suspense
} from "react";

import {
  useRouter,
  useSearchParams
} from "next/navigation";

import {
  motion,
  useInView
} from "framer-motion";

import NewsCard from "@/components/NewsCard";
import NewsDetails from "@/components/NewsDetails";
import BlogRow from "@/components/BlogRow";

import { newsData } from "@/Data/news";
import { blogsData } from "@/Data/blogs";

import JsonLd from "@/components/geo/JsonLd";

import {
  generateCollectionSchema
} from "@/lib/geo/collectionSchema";

import {
  newsCollection
} from "@/Data/geo/newsCollection";

const ease = [0.22, 1, 0.36, 1];
const scrollKey = "news-scroll";

// =====================================================
// NEWS CARD GRID
// =====================================================

function CardGrid({
  data,
  onOpen,
  isActive = true
}) {

  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    amount: 0.1
  });

  return (

    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
    >

      {data.map((item, i) => (

        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 50 }}
          animate={
            inView
              ? { opacity: 1, y: 0 }
              : {}
          }
          transition={{
            duration: 0.6,
            ease,
            delay: i * 0.1
          }}
        >

          <NewsCard
            news={item}
            href={`/news/${encodeURIComponent(item.pageTag)}/`}
            isActive={isActive}
            onClick={() => onOpen(item)}
          />

        </motion.div>

      ))}

    </div>

  );
}

// =====================================================
// SECTION BADGE
// =====================================================

function SectionBadge({ label }) {

  return (

    <motion.div
      className="relative inline-block rounded-full max-w-fit p-px"
      style={{
        background:
          "linear-gradient(to right, rgba(225,37,27,0.5), transparent 43%), linear-gradient(to left, rgba(225,37,27,0.5), transparent 33%)",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
    >

      <span className="inline-block text-[16px] font-bold uppercase text-[#FFF] bg-[#0c0606] px-5 py-2 rounded-full">

        {label}

      </span>

    </motion.div>

  );
}

// =====================================================
// TAB BAR
// =====================================================

function TabBar({ activeTab, onChange }) {

  return (

    <div className="flex items-center gap-2">

      <SectionBadge label="News & Updates" />

      <motion.button
        onClick={() => onChange("blogs")}
        className={`relative inline-flex items-center px-5 py-2 rounded-full text-[14px] font-semibold uppercase tracking-wider transition-colors duration-200 border cursor-pointer ${
          activeTab === "blogs"
            ? "text-white border-[#E1251B] bg-[#1a0606]"
            : "text-gray-400 border-[#2a2a2a] bg-transparent hover:border-[#E1251B] hover:text-white"
        }`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease,
          delay: 0.1
        }}
      >

        Blogs

        {activeTab === "blogs" && (

          <motion.span
            layoutId="tab-active-dot"
            className="ml-2 w-1.5 h-1.5 rounded-full bg-[#E1251B] inline-block"
          />

        )}

      </motion.button>

    </div>

  );
}

// =====================================================
// QUERY PARAMETER READER - GEO OPTIMIZATION
// =====================================================

function NewsQueryReader({ onQueryChange }) {

  const searchParams = useSearchParams();

  useEffect(() => {

    onQueryChange({

      article: searchParams.get("article"),

      view: searchParams.get("view")

    });

  }, [searchParams, onQueryChange]);

  return null;
}

// =====================================================
// MAIN NEWS PAGE
// =====================================================

function NewsPageInner({ query }) {

  const router = useRouter();

  const articleParam = query?.article;

  const viewParam = query?.view;

  const selectedNews = articleParam

    ? newsData.find(
        (n) => n.pageTag === articleParam
      ) ?? null

    : null;

  const view =
    viewParam === "blogs"
      ? "blogs"
      : "news";

  // =====================================================
  // RESTORE SCROLL
  // =====================================================

  useEffect(() => {

    if (!query) return;

    if (!selectedNews && view === "news") {

      const saved =
        sessionStorage.getItem(scrollKey);

      if (saved) {

        const y = parseInt(saved, 10);

        requestAnimationFrame(() => {

          import("@/components/LenisProvider")
            .then(({ lenisInstance }) => {

              if (lenisInstance) {

                lenisInstance.scrollTo(y, {
                  immediate: true
                });

              } else {

                window.scrollTo(0, y);

              }

            });

        });

        sessionStorage.removeItem(scrollKey);

      }
    }

  }, [selectedNews, view, query]);

  // =====================================================
  // SCROLL TO TOP WHEN OPENING ARTICLE
  // =====================================================

  useEffect(() => {

    if (selectedNews || view === "blog-detail") {

      import("@/components/LenisProvider")
        .then(({ lenisInstance }) => {

          if (lenisInstance) {

            lenisInstance.scrollTo(0, {
              immediate: true
            });

          } else {

            window.scrollTo(0, 0);

          }

        });

    }

  }, [articleParam, view, selectedNews]);

  // =====================================================
  // NAVIGATION
  // =====================================================

  async function openNewsItem(item) {

  const { lenisInstance } = await import(
    "@/components/LenisProvider"
  );

  sessionStorage.setItem(
    scrollKey,
    String(lenisInstance?.scroll ?? window.scrollY)
  );

  router.push(
    `/news/${encodeURIComponent(item.pageTag)}/`,
    { scroll: false }
  );

}

  function goBackToNews() {

    router.push(
      "/news",
      { scroll: false }
    );

  }

  function openBlogList() {

    router.push(
      "/news?view=blogs",
      { scroll: false }
    );

  }

  function openBlog(blog) {

    router.push(
      `/news/blog/${blog.slug}`,
      { scroll: false }
    );

  }

  // =====================================================
  // INDIVIDUAL NEWS ARTICLE VIEW
  // =====================================================

  if (selectedNews) {

    return (

      <section className="w-[90%] md:w-[80%] mx-auto py-3 md:py-20 min-h-screen">

        <NewsDetails
          news={selectedNews}
          onBack={goBackToNews}
        />

        <BottomGlow />

      </section>

    );
  }

  // =====================================================
  // NEWS AND BLOG LISTING VIEWS
  // =====================================================

  return (

    <section className="w-[90%] md:w-[80%] mx-auto py-3 md:py-20 min-h-screen">

      {/* GEO COLLECTION SCHEMA */}

      <JsonLd
        data={generateCollectionSchema(newsCollection)}
      />

      {/* =====================================================
          NEWS LIST
      ===================================================== */}

      <div
        id="news-list"
        hidden={view !== "news"}
      >

        <div className="mb-10">

          <TabBar
            activeTab={view}
            onChange={(tab) =>
              tab === "blogs"

                ? openBlogList()

                : goBackToNews()
            }
          />

        </div>

        <CardGrid
          data={[...newsData].reverse()}
          onOpen={openNewsItem}
          isActive={view === "news"}
        />

      </div>

      {/* =====================================================
          BLOG LIST
      ===================================================== */}

      <div
        id="blog-list"
        hidden={view !== "blogs"}
      >

        <div className="flex items-center gap-3 mb-8">

          <motion.button
            onClick={goBackToNews}
            className="group inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
            whileHover={{ x: -3 }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 22
            }}
          >

            <motion.span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#2A2A2A] group-hover:border-[#E1251B] transition-colors"
              whileHover={{ scale: 1.1 }}
            >

              ←

            </motion.span>

            <span className="text-[13px]">

              Back to News

            </span>

          </motion.button>

          <span className="text-gray-700 select-none">

            /

          </span>

          <SectionBadge label="Blogs" />

        </div>

        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0 }}
          animate={{
            opacity: view === "blogs" ? 1 : 0
          }}
          transition={{
            duration: 0.4,
            ease
          }}
        >

          {blogsData.map((blog, i) => (

            <BlogRow
              key={blog.id}
              blog={blog}
              index={i}
              href={`/news/blog/${encodeURIComponent(blog.slug)}/`}
              isActive={view === "blogs"}
              onClick={openBlog}
            />

          ))}

        </motion.div>

      </div>

      <BottomGlow />

    </section>

  );
}

// =====================================================
// BOTTOM GLOW
// =====================================================

function BottomGlow() {

  return (

    <div
      className="pointer-events-none relative left-1/2 -translate-x-1/2 w-full h-10 rounded-full my-16"
      style={{
        background:
          "radial-gradient(ellipse at bottom, rgba(225,37,27,.3) 0%, transparent 60%)"
      }}
    />

  );
}

// =====================================================
// PAGE EXPORT
// =====================================================

export default function NewsPage() {

  const [query, setQuery] = useState(null);

  return (

    <>

      <Suspense fallback={null}>

        <NewsQueryReader
          onQueryChange={setQuery}
        />

      </Suspense>

      <NewsPageInner query={query} />

    </>

  );
}