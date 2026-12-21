"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import NewsDetails from "@/components/NewsDetails";

import {
  lenisInstance
} from "@/components/LenisProvider";

export default function NewsDetailClient({ news }) {

  const router = useRouter();

  useEffect(() => {

    if (!news) {
      router.replace("/news");
      return;
    }

    if (lenisInstance) {

      lenisInstance.scrollTo(0, {
        immediate: true
      });

    } else {

      window.scrollTo(0, 0);

    }

  }, [news, router]);

  if (!news) return null;

  return (

    <section className="w-[90%] md:w-[80%] mx-auto py-3 md:py-20 min-h-screen">

      <NewsDetails
        news={news}
        onBack={() =>
          router.push("/news", {
            scroll: false
          })
        }
      />

    </section>

  );
}