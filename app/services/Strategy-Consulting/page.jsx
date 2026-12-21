"use client";

import { Fragment } from "react";
import DynamicHeader from "@/components/DynamicHeader";
import FeatureSection from "@/components/FeatureSection";

import {
  strategyParagraphs,
  strategySections
} from "@/Data/geo/strategyConsulting";

export default function Page() {
  return (
    <main className="relative">

      <DynamicHeader
        tagText="STRATEGY & CONSULTING"
        title="Strategy That Adapts to Your Needs"
        paragraphs={strategyParagraphs}
        desktopBg="https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/stdeskb.png"
        mobileImg="https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/scmobi.png"
      />

      <div className="py-5 w-[90%] md:w-[80%] mx-auto">

        {strategySections.map((section, index) => (

          <Fragment key={section.tagText}>

            {index > 0 && <div className="py-5" />}

            <FeatureSection
              tagText={section.tagText}
              imageSrc={section.imageSrc}
              imageAlt={section.imageAlt}
              imagePosition={section.imagePosition}
              paragraphs={section.paragraphs}
              buttons={
                section.caseStudy
                  ? [
                      {
                        label: section.caseStudy.buttonLabel,
                        type: "primary",
                        href: `/our-work?project=${section.caseStudy.projectId}&from=%2Fservices%2FStrategy-Consulting`
                      }
                    ]
                  : undefined
              }
            />

          </Fragment>

        ))}

      </div>

    </main>
  );
}