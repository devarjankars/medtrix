"use client";
import DynamicHeader from '@/components/DynamicHeader';
import CapabilitiesSection from "@/components/CapabilitiesSection";

const strategyParagraphs = [
  "MedTrix delivers large-scale pharmaceutical content production and omnichannel engagement solutions, including Veeva content development, HCP websites, medical animations and interactive experiences. Our delivery model combines domain expertise, structured workflows and AI-powered tools to support customer engagement design, content intelligence, digital optimization, meetings and events.",

  "Our proprietary AI Catalysts are integrated into our delivery ecosystem and, where appropriate, made available to our clients to enhance speed, consistency, and efficiency. Our model has helped clients achieve up to a 50% reduction in MLR approval time, significantly accelerating time to market."
];

export default function Commercial_Solutions() {
  return (
    <main className="relative ">
      <DynamicHeader
        tagText="COMMERCIAL SOLUTIONS"
        title="Capability to Achieve Transformational Outcomes"
         mobileImg={"https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/csmobil.png"}
         desktopImgHeight={"700px"}
         desktopImgAlign={"top"}
         desktopBg={"https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/csbg.jpg"}
        paragraphs={strategyParagraphs}
        statsCards={[
          {
            value: "100,000+",
            label: "Assets Created",
          },
          {
            value: "AI",
            label: "Catalysts",
          },
          {
            value: "Faster MLR",
            label: "Approval",
          },
        ]}
      />
      <div className="p w-[90%] md:w-[80%] mx-auto">
        <section className="relative bg-black lg:py-[100px]  py-[50px]  overflow-hidden">
          <CapabilitiesSection />
        </section>
      </div>
    </main>
  );
}