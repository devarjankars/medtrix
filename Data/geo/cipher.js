export const products = [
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
      "AI can assist with scripts, visual storyboards, voice, imagery, animation concepts, and other production elements, while medical, creative, and production specialists retain control over scientific accuracy, storytelling, brand alignment, and final execution. AI can assist with scripts, visual storyboards, voice, imagery, animation concepts, and other production elements, while medical, creative, and production specialists retain control over scientific accuracy, storytelling, brand alignment, and final execution.",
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

export const cipher = {

  name: "Cipher",

  path: "/cipher/",

  description:
    "Cipher is MedTrix’s AI-enabled platform for pharma and healthcare content creation, digital production, and review workflows.",

  applicationCategory: "BusinessApplication",

  applicationSubCategory:
    "Healthcare Content Creation and Review Workflows",

  audience: "Pharmaceutical and life sciences companies",

  features: products.map(product =>

    `${product.name}: ${product.title}. ${
      product.descriptions
        .map(description =>
          description.replace(/<[^>]*>/g, "")
        )
        .join(" ")
    }`

  )
};