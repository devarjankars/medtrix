export const tabs = [
  "Experiences",
  "Websites",
  "Videos",
  "3D Content, MOA/MOD",
  "Interactive Platforms",
];

export const tabContent = {
  "Experiences": {
    mediaType: "video",
    mediaSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Video/AMI_Aesthetic_Showcase_01_new.mp4",
    headline: "Experiences",
    desc: "Immersive and stunning experiential solutions for communication at Congresses, Symposia, and meetings that deliver engaging, compliant, and scalable digital experiences",
    points: [
      { title: "Multi-Screen LED Experiences", desc: "Synchronized engagement solutions for Congresses" },
      { title: "Immersive Experiences", desc: "Large-screen and HMD-driven experiences for individual and group engagement" },
      { title: "Device-Independent Experiences", desc: "Browser-based scalable experiences across devices" },
    ],
    caseStudy: null,
  },
  "Websites": {
    mediaType: "image",
    mediaSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/ourcap2.jpg",
    headline: "Websites",
    desc: "End-to-end capability for design, development, SEO, deployment, maintenance, and omnichannel integration of websites and microsites",
    points: [
      { title: "Audience Expertise", desc: "Websites across brand, HCP, patient, disease education, and medical affairs audiences" },
      { title: "CMS & Platforms", desc: "Expertise across Drupal, WordPress, Adobe Experience Manager, and headless CMS platforms" },
      { title: "Compliance & Integrations", desc: "Capabilities across GDPR/HIPAA/SOC2 compliance and Veeva PromoMats/Engage Integrations" },
    ],
    caseStudy: null,
  },
  "Videos": {
    mediaType: "video",
    mediaSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Video/Celltrion_Whiteboard_Animation+_Video+1+%281%29.mp4",
    headline: "Videos",
    desc: "Video development capabilities to produce compelling narratives using the whole spectrum of video animation style",
    points: [
      { title: "2D and 3D Videos", desc: "Full-scale production capabilities for 2D and 3D video content of varying complexity of animation" },
      { title: "Live Action Videos", desc: "Planning, production, and post-production of KOL and patient videos" },
      { title: "Multimodal Videos", desc: "Video content deployed as standard videos and immersive AR/VR experiences" },
    ],
    caseStudy: null,
  },
  "3D Content, MOA/MOD": {
    mediaType: "video",
    mediaSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Video/Showreel3d(1).mp4",
    headline: "3D Content, MOA/MOD",
    desc: "3D mechanism of action (MOA) and mechanism of disease (MOD) videos, developed by seasoned 3D artists and guided by medical experts",
    points: [
      { title: "MOA and MOD Videos", desc: "Hyper realistic and scientifically accurate structures and animations" },
      { title: "3D Content Development", desc: "3D content development for integration into banners, slides, detail aids, websites etc." },
    ],
    caseStudy: { label: "Read the Keytruda MOD Case Study →", href: "/our-work?project=merck-keytruda-mod&from=%2Fservices%2FCommercial_Solutions" },
  },
  "Interactive Platforms": {
    mediaType: "image",
    mediaSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/Lilly.png",
    headline: "Interactive Platforms",
    desc: "Custom applications and data-driven platforms that enable informed decision-making and effective engagement",
    points: [
      { title: "Interactive Guidelines and Management Algorithms", desc: "Applications that support and augment clinical decision making" },
      { title: "Product and Data-Driven Applications", desc: "Unified data and product portfolio showcase platforms for web and interactive screens" },
      { title: "Webcast and Symposia Platform", desc: "Unified platform for onboarding, video streaming, quiz and interaction delivery for webinars" },
    ],
    caseStudy: { label: "Read the Lilly COMPASS Case Study →", href: "/our-work?project=lilly-med-affairs-intelligence&from=%2Fservices%2FCommercial_Solutions" },
  },
};

const imageBase =
  "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image";

export const engageItems = [
  {
    title: "Emailers",
    img: `${imageBase}/valuecard1.png`,
    desc: "Veeva, SFMC, and third-party platforms"
  },
  {
    title: "Paid & Earned Media",
    img: `${imageBase}/valuecard2.png`,
    desc: "Interactive banners and HCP platforms"
  },
  {
    title: "Rep-Driven Engagements",
    img: `${imageBase}/valuecard3.png`,
    desc: "E-detailers and explainers"
  }
];

export const educateItems = [
  {
    title: "E-Detailers",
    img: `${imageBase}/ed1.png`,
    desc: "Designed for Veeva and other leading platforms"
  },
  {
    title: "Learning Solutions",
    img: `${imageBase}/ed2.png`,
    desc: "Custom-built digital learning programs tailored to diverse audiences"
  },
  {
    title: "Learning Management System",
    img: `${imageBase}/ed3.png`,
    desc: "Proprietary platform for scalable deployment, tracking, and optimization"
  },
  {
    title: "Authoring Expertise",
    img: `${imageBase}/ed4.png`,
    desc: "Articulate 360, Rise, and Adobe Captivate"
  }
];

export const commercialSolutions = {

  name: "Pharmaceutical Commercial Solutions",

  path: "/services/Commercial_Solutions/",

  serviceType: "Pharmaceutical Commercial Solutions",

  description:
    "Large-scale, high-quality content production, customer engagement design, content intelligence and digital optimization, meetings and events support through a model that combines domain expertise, structured workflows, and AI-powered tools.",

  audience: "Pharmaceutical and life sciences companies",

  sections: [

    // Automatically include all five capability tabs
    ...tabs.map((tab) => ({

      label: tabContent[tab].headline,

      description: tabContent[tab].desc,

      items: tabContent[tab].points.map((point) => ({
        title: point.title,
        points: [point.desc]
      }))
    })),

    // Engage capabilities
    {
      label: "Engage",

      description:
        "High-impact engagement assets across all channels",

      items: engageItems.map((item) => ({
        title: item.title,
        points: [item.desc]
      }))
    },

    // Educate capabilities
    {
      label: "Educate",

      description:
        "Scalable learning and engagement solutions that enable effective knowledge transfer and HCP engagement",

      items: educateItems.map((item) => ({
        title: item.title,
        points: [item.desc]
      }))
    }
  ]
};