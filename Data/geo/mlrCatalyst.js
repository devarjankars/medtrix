export const features = [
  {
    no: "01",
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/ai1.png",
    title: "Using AI to Simplify Repetitive Tasks",
    desc: "Quantitative and qualitative evaluation of alignment with pre-approved documents, claims, use-cases, variations for modular content etc.",
    video: "https://d218mh3sadleh5.cloudfront.net/Clients/Gen_AI/assets/Video_1.mp4",
    bg: "bg-white/95",
    reverse: false,
  },
  {
    no: "02",
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/ai2.png",
    title: "AI Built Specifically With Approved Documents",
    desc: "A system that works strictly off of role-specific, pre-approved knowledge base for Medical Affairs, Brand Teams, Legal, and Regulatory functions.",
    video: "https://d218mh3sadleh5.cloudfront.net/Clients/Gen_AI/assets/Video_2.mp4",
    bg: "bg-zinc-900",
    reverse: true,
  },
  {
    no: "03",
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/ai3.png",
    title: "AI-Driven Accuracy Assessment",
    desc: "Multi-modal AI evaluates text, images, tables, and videos for review accuracy using validated statistical techniques.",
    video: "https://d218mh3sadleh5.cloudfront.net/Clients/Gen_AI/assets/Video_3.mp4",
    bg: "bg-white",
    reverse: false,
  },
];

export const advantages = [
  {
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/adv1.png",
    title: "Reducing the Time Required for All Steps of Review",
    desc: "LLM-enabled, optimize linking of source documentation and highlights for the specific part of the source document optimizes review time.",
  },
  {
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/adv2.png",
    title: "Mitigating Effects of Personnel Changes",
    desc: "Machine learning components ensure that knowledge of every reviewer is captured and incorporated into the tool continuously.",
  },
  {
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/adv3.png",
    title: "Suggestions for Improvement of Content",
    desc: "Carefully engineered prompts ensure that the AI generates accurate suggestions for improvement of content.",
  },
  {
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/adv4.png",
    title: "Enabling Reviewers to Focus Their Intelligence",
    desc: "Reviewers queries based on their expert knowledge included by a feature that allows them to send well-defined queries to the AI.",
  },
  {
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/adv5.png",
    title: "Accuracy Evaluation Guided by Human Intelligence",
    desc: "Enables the reviewer to pose a user-defined query that guides the expert reviewer in conducting the accuracy evaluation",
  },
  {
    img: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/adv6.png",
    title: "Veeva Integration and Secured Knowledge Base/Role-Based Knowledge Access",
    desc: "Veeva integration allows users to view and update content within the Veeva platform. Users are granted access to files according to their role. ",
  },
];

export const mlrCatalyst = {

  name: "MLR Catalyst",

  path: "/MLR-Catalyst/",

  description:
    "MLR Catalyst is an AI-powered medical, legal and regulatory review tool for pharmaceutical and healthcare communications, using retrieval-augmented generative AI and pre-approved knowledge bases to support review workflows.",

  applicationCategory: "BusinessApplication",

  applicationSubCategory:
    "Medical, Legal and Regulatory Review",

  audience:
    "Pharmaceutical medical affairs, brand, legal and regulatory teams",

  features: [
    ...features,
    ...advantages
  ].map(item => `${item.title}: ${item.desc}`)
};