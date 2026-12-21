"use client";

import { useState } from "react";
import Link from "next/link";
import { HeaderDemo, CapabilityDemo } from "./Demo";
import AnimatedCta from "@/components/AnimatedCta";

const stepIconPaths = {
  shield: ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z", "m9 12 2 2 4-4"],
  search: ["m21 21-4.35-4.35", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"],
  sparkles: ["m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z", "m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"],
  message: ["M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"],
  layout: ["M3 3h8v8H3z", "M13 3h8v5h-8z", "M13 10h8v11h-8z", "M3 13h8v8H3z"],
  layers: ["m12 2 9 5-9 5-9-5 9-5Z", "m3 12 9 5 9-5", "m3 17 9 5 9-5"],
  file: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "m9 15 2 2 4-4"],
};

function StepIcon({ name, size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {stepIconPaths[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

function Chevron({ direction = "right", size = 20, className = "" }) {
  const path = direction === "down" ? "m6 9 6 6 6-6" : "m9 6 6 6-6 6";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const metrics = [
  {
    prefix: "Up to",
    value: "60%",
    description: "Faster content production",
  },
  {
    prefix: "Up to",
    value: "50%",
    description: "Reduction in repetitive production effort",
  },
  {
    prefix: "Up to",
    value: "40%",
    description: "Reduction in content rework through AI-powered MLR review",
  },
  {
      prefix: "Up to",
    value: "50%",
    description: "Overall cost savings",
  },
];
const products = [
  {
    name: "Storyboard",
    title: "From source content to an editable first draft",
    button: "Watch Cipher create a storyboard",
    image: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/cipherStoryboard.png",
    descriptions: [
      "Cipher helps transform briefs and validated source information into structured first-draft storyboards.",
      "The CIPHER-Storyboard retrieves relevant information from the knowledge repository and uses generative AI to organize it within the required communication framework or template.",
      "The resulting storyboard remains editable, allowing medical writers/editors to review, refine, and optimize the narrative while maintaining visibility to the supporting source information.",
    ],
  },
  {
    name: "Email",
    title: "From approved storyboard to channel-ready email",
    button: "Watch Cipher create an email",
    image: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/cipherEmail.png",
    descriptions: [
      "Cipher transforms approved storyboards into <b>channel-ready emails</b>, using brand-defined templates, reusable modules, and approved content to maintain consistency from narrative to final execution.",
      "Built for pharma workflows, it can incorporate client- and brand-specific MLR requirements, generate downloadable <b>VSBs for MLR submission</b>, and produce HTML tested across commonly used channels, including <b>SFMC and Veeva</b>.",
      "Reduces repetitive production effort, minimizes downstream corrections, and accelerates deployment.",
    ],
  },
  {
    name: "Banner",
    title: "Scale campaign content across formats",
    button: "Watch Cipher create a banner",
    image: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/cipherBanner.png",
    descriptions: [
      "Cipher transforms approved content and creative direction into <b>channel-ready digital banners</b> across multiple formats and dimensions.",
      "Built for pharma advertising, it can optimize banners to <b>commonly used media specifications</b> and incorporate <b>ISI, fair balance, prescribing information links, legal disclaimers, and other mandatory regulatory elements</b>.",
    ],
  },
  {
    name: "Video",
    title: "AI-enabled workflows across video development",
    button: "Watch Cipher create a video",
    image: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/cipherVideo.png",
    descriptions: [
      "Cipher brings AI into the video development process—from early-stage concept and scripting through storyboarding and production support.",
      "AI can assist with scripts, visual storyboards, voice, imagery, animation concepts, and other production elements, while medical, creative, and production specialists retain control over scientific accuracy, storytelling, brand alignment, and final execution. ",
      "This creates opportunities to develop video content faster and explore a broader range of creative approaches without removing expert oversight from the process.",
    ],
  },
  {
    name: "Review (MLR Catalyst)",
    title: "Review intelligence built into the workflow",
    button: "Watch Cipher simplify review",
    image: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/cipherReview.png",
    descriptions: [
      "Cipher Review brings review intelligence earlier into content development, helping reduce the time and repetitive effort involved in MLR/PRC review.",
      "Grounded in a validated, <b>brand-specific knowledge bank,</b> it can validate claims and references, identify inconsistencies, and flag areas requiring expert attention. <b>MLR reviewer personas</b> and brand-specific requirements further help anticipate potential review considerations before formal submission.",
      "By automating repetitive checks, Cipher enables reviewers to <b>focus on areas requiring expert judgment</b>, helping reduce avoidable review cycles.",
    ],
  },
];

function renderDescription(description) {
  const emphasisPattern = /<(b|strong|i|em)>(.*?)<\/\1>/gi;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = emphasisPattern.exec(description)) !== null) {
    if (match.index > lastIndex) {
      parts.push(description.slice(lastIndex, match.index));
    }

    const isBold = match[1].toLowerCase() === "b" || match[1].toLowerCase() === "strong";
    parts.push(isBold ? match[2] : (
      <em key={match.index} className="italic text-[#d4d0d0]">{match[2]}</em>
    ));
    lastIndex = emphasisPattern.lastIndex;
  }

  if (lastIndex < description.length) {
    parts.push(description.slice(lastIndex));
  }

  return parts;
}

function PlayCircle({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m10 8 6 4-6 4V8Z" />
    </svg>
  );
}

function CipherLogo() {
  return (
    <img
      src="/cipher-logo.png"
      alt="Cipher"
      className="h-7 w-[100px] shrink-0 object-contain sm:h-9 sm:w-[128px]"
    />
  );
}

const steps = [
  { number: "01", label: <>VALIDATED<br />KNOWLEDGE</>, icon: "shield" },
  { number: "02", label: <>TRACEABLE<br />INFORMATION</>, icon: "search" },
  { number: "03", label: <>AI CONTENT<br />DEVELOPMENT</>, icon: "sparkles" },
  { number: "04", label: <>GENERATIVE<br />DESIGN</>, icon: "message" },
  { number: "05", label: <>AI-ASSISTED<br />PRODUCTION</>, icon: "layout" },
  { number: "06", label: <>REVIEW</>, icon: "layers" },
  { number: "07", label: <>VALIDATION</>, icon: "file" },
];

export default function CipherPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <main className="relative overflow-hidden bg-black text-white">
      <section className="bg-[radial-gradient(ellipse_80%_20%_at_bottom,#00282e,transparent)]">
        <div className="mx-auto grid w-[90%] gap-5 py-9 md:w-[80%] lg:grid-cols-2 lg:gap-x-10 lg:py-18">
          <div>
            <span className="mb-5 inline-flex rounded-full border border-[#81342a] bg-[#160908] px-4 py-2">
              <img src="/cipher-logo.png" alt="CIPHER" className="w-16" />
            </span>
            <h1 className="bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-[min(8.4vw,48px)] font-medium leading-tight tracking-tight text-transparent lg:text-[3.1vw]">
              Decoding complexity.<br />Catalyzing healthcare.
            </h1>
          </div>
          <HeaderDemo />
          <div className="flex flex-col items-start gap-5">
            <p className="leading-relaxed text-neutral-400">The content for pharma owes responsibility and commitment to patients. It must be scientifically validated, visually captivating, delivered in innovative formats, and now has to be produced faster and at lower cost than ever. This complex undertaking requires coordination across multiple teams, with numerous handoffs and rounds of review.</p>
            <div className="flex flex-col gap-3">
              <p className="text-base font-bold leading-snug text-white lg:text-lg">
                <span className="text-[#ff3034]">CIPHER</span> by MedTrix is an
                AI-enabled pharmaceutical content creation platform with five integrated
                modules for medical storyboarding, email development, banner production,
                video creation and MLR review.
              </p>
              <p className="text-[16px] leading-[130%] text-[#d1d5db] lg:text-[19px]">
                Cipher builds on our years of expertise in pharma communications and reflects a pharma-specific application of AI expertise — and is already being used to deliver a variety of content in pilot and live client projects.
              </p>
            </div>
            <AnimatedCta href="/contact">Book a Demo</AnimatedCta>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-black py-16 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-16 w-full -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(ellipse at bottom, rgba(225,37,27,0.35) 0%, transparent 80%)" }}
        />
        
      <div className="relative z-10 mx-auto w-[90%] py-5 md:w-[80%]">
        {/* Section heading */}
          <div className="mb-8 inline-flex rounded-full bg-[#292929] px-5 py-4">
            <h2 className="text-xs font-semibold tracking-[0.25em] sm:text-sm">
              CIPHER
            </h2>
          </div>

        {/* Image and description */}
        <div className="mb-11 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:gap-16">
          {/* Workflow illustration */}
          <div className="flex items-center justify-start overflow-hidden  md:min-h-0 md:px-0 md:py-0">
            <img
              src="https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/Cipher image.png"
              alt="Cipher platform workflow"
              className="relative z-10 h-auto w-full rounded-2xl border border-[#383838] object-contain object-left"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col justify-center text-left border-t border-[#383838] pt-6 md:border-l md:border-t-0 md:py-0 md:pl-8 lg:pl-16">
            <p className="mb-4 text-base leading-[1.9] tracking-[-0.025em] text-[#eeeeee] sm:text-lg">
             From idea to a ready-to-ship deliverable in days, not months.
Validated prompts convert a concept to structured copy from a pre-approved knowledge bank with a few clicks.

            </p>
            <p className="mb-4 text-base leading-[1.9] tracking-[-0.025em] text-[#eeeeee] sm:text-lg">
               Each statement strictly adheres to the science, is referenced to the source, and MLR-review ready.
            </p>

            <p className="mb-4 text-base leading-[1.9] tracking-[-0.025em] text-[#eeeeee] sm:text-lg">
              Colors, designs, and images that comply with pre-defined brand guidelines are automatically added.
            </p>

            <p className="text-base leading-[1.9] tracking-[-0.025em] text-[#eeeeee] sm:text-lg">
              Cipher handles the technical execution by instantly generating and exporting production-ready code for immediate deployment.
            </p>
          </div>
        </div>

       
      </div>
    </section>

     {/*  */}
    <section className="relative overflow-hidden bg-black py-16 text-white lg:py-24">
      {/* Bottom red ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-16 w-full -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(ellipse at bottom, rgba(225,37,27,0.35) 0%, transparent 80%)" }}
      />

      <div className="relative mx-auto w-[90%] py-5 md:w-[80%]">
        {/* Section label */}
          <div className="mb-6">
            <h2 className="inline-flex rounded-full bg-[#292929] px-6 py-4 text-xs font-semibold tracking-[0.22em] text-white sm:text-sm">
              MEASURABLE BUSINESS IMPACT
            </h2>
          </div>

        {/* Introduction */}
        <p className="mb-10 max-w-none text-base  tracking-[-0.025em] text-[#eeeeee] sm:text-lg lg:mb-8 lg:text-[23px] ">
          By integrating AI across content development, production, and review,
          Cipher is designed to deliver measurable improvements in speed,
          efficiency, quality, and cost.
        </p>

        {/* Metric cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {metrics.map((metric) => (
            <div
              key={metric.description}
              className="group min-h-[230px] rounded-xl border border-[#292626] bg-gradient-to-br from-[#1c1919] via-[#171414] to-[#0d0b0b] px-7 py-7 transition-colors duration-300 hover:border-[#443030] sm:min-h-[245px] lg:px-[34px] lg:py-8"
            >
              {/* Red accent */}
              <div className="mb-5 h-[3px] w-[38px] bg-[#ff3038]" />

              {/* Reserve the prefix line so every metric value aligns. */}
              <p className="mb-1 min-h-[1.5em] text-base leading-normal text-[#858181] sm:text-lg">
                {metric.prefix}
              </p>

              {/* Metric */}
              <p className="mb-3 text-[48px] font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-[52px] lg:text-[56px]">
                {metric.value}
              </p>

              {/* Description */}
              <p className="max-w-[280px] text-base leading-[1.65] text-[#898585] sm:text-lg">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    {/*  */}
     <section className="relative overflow-hidden bg-[#090403] py-10 font-sans text-white lg:py-14">
      {/* Ambient red glow */}
     
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-16 w-full -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(ellipse at bottom, rgba(225,37,27,0.35) 0%, transparent 80%)" }}
      />
          {/*  */}
      <div className="relative mx-auto w-[90%] py-5 md:w-[80%]">
        {/* Section label */}
          <div className="mb-6">
            <h2 className="inline-flex rounded-full bg-[#292929] px-5 py-2.5 text-xs font-semibold tracking-[0.22em] text-white sm:text-sm">
              CIPHER CAPABILITIES
            </h2>
          </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Cipher capabilities"
          className="mb-6 flex flex-wrap items-center gap-2.5 rounded-[20px] border border-[#302d2d] bg-[#1b1b1b] p-3 sm:gap-4 sm:p-4 lg:mb-8 lg:flex-nowrap lg:gap-1 lg:rounded-full lg:p-1.5"
        >
          {products.map((product, index) => (
            <button
              key={product.name}
              id={`product-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls={`product-panel-${index}`}
              onClick={() => setActiveIndex(index)}
              className={`min-h-10 whitespace-nowrap rounded-full border px-3 py-2.5 text-[13px] transition-colors duration-200 sm:px-5 sm:text-base lg:min-h-10 lg:flex-1 lg:border-transparent lg:px-5 ${
                activeIndex === index
                  ? "border-[#ff3034] bg-[#ff3034] font-semibold text-white"
                  : "border-[#393939] text-[#e7e7e7] hover:bg-white/5"
              }`}
            >
              {product.name}
            </button>
          ))}
        </div>

          {/* Product panels */}
          {products.map((product, productIndex) => {

            const isActive = activeIndex === productIndex;
            const isReview = productIndex === products.length - 1;

            const demoHeading = (
              <>
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xl font-medium text-[#ff3034] lg:text-[1.9vw]">
                  <CipherLogo />
                  <h3>{product.name}</h3>
                </div>

                <p className="max-w-[22ch] text-lg leading-snug tracking-tight lg:text-[1.85vw]">
                  {product.title}
                </p>
              </>
            );

            return (

              <div
                key={product.name}
                id={`product-panel-${productIndex}`}
                role="tabpanel"
                aria-labelledby={`product-tab-${productIndex}`}
                hidden={!isActive}
                className="rounded-[28px] border border-[#302d2d] bg-[#1b1b1b] p-5 sm:p-6 lg:rounded-[28px] lg:p-5"
              >

                {isReview ? (

                  <div className="relative min-w-0 lg:aspect-[2.6/1] lg:overflow-hidden lg:rounded-[18px] lg:bg-[#080909]">

                    {isActive && (
                      <img
                        key={product.image}
                        src={product.image}
                        alt={`${product.name} capability`}
                        className="block aspect-[1.8] w-full rounded-[14px] object-cover object-center lg:absolute lg:inset-0 lg:h-full lg:rounded-none"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}

                    <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black via-black/75 to-transparent lg:block" />

                    <div className="relative z-10 pt-5 text-left lg:text-left lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[48%] lg:max-w-[560px] lg:items-center lg:px-10 lg:py-8">

                      <div>

                        <div className="mb-4 flex flex-wrap gap-2.5 lg:mb-6 lg:justify-start">

                          <CipherLogo />

                          <h3 className="text-xl text-white sm:text-2xl lg:text-[clamp(20px,1.8vw,32px)]">
                            {product.name}
                          </h3>

                        </div>

                        <p className="mb-5 text-lg font-medium leading-[1.4] tracking-[-0.025em] sm:text-[28px] lg:text-[clamp(24px,2.2vw,40px)]">
                          {product.title}
                        </p>

                        <Link
                          href="/MLR-Catalyst"
                          className="inline-flex items-center gap-2 rounded-full bg-[#ff3034] px-5 py-1.5 text-sm font-semibold text-white shadow-[0_5px_24px_rgba(255,48,52,0.18)] transition hover:bg-[#e92228] sm:text-[17px]"
                        >

                          <PlayCircle size={30} />

                          {product.button}

                        </Link>

                      </div>

                    </div>

                  </div>

                ) : isActive ? (

                  <CapabilityDemo
                    key={product.name}
                    product={product}
                  >

                    {demoHeading}

                  </CapabilityDemo>

                ) : (

                  <div>
                    {demoHeading}
                  </div>

                )}

                {/* Capability descriptions */}

                <div className="grid grid-cols-1 gap-6 pt-6 lg:grid-cols-3 lg:gap-6 lg:px-2 lg:pb-8 lg:pt-7">

                  {product.descriptions.map((description, index) => (

                    <div key={`${product.name}-${index}`}>

                      <span className="mb-3 block text-[36px] sm:text-[44px] font-light leading-none tracking-[-0.04em] text-[#ff3034]">
                        0{index + 1}
                      </span>

                      <p className="text-[15px] leading-[1.65] text-[#999595] sm:text-lg lg:text-[clamp(15px,1.15vw,20px)]">
                        {renderDescription(description)}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            );

          })}

        {/* CTA */}
        <div className="mt-8 flex justify-center sm:mt-8">
          <AnimatedCta href="/contact">Book a Demo</AnimatedCta>
        </div>
      </div>
    </section>
    </main>
  );
}
