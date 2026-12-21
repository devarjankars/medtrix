export const strategyParagraphs = [
  "MedTrix provides pharmaceutical strategy and launch consulting, supporting healthcare brands across different stages of growth through Agency of Record partnerships and flexible, decoupled engagement models.",

  "For emerging and mid-sized pharma, we deliver end-to-end brand strategy and execution. For larger organizations, we complement existing ecosystems—driving innovation, omnichannel excellence, and high-impact strategic initiatives."
];

export const strategySections = [
  {
    tagText: "Launch and lifecycle",
    imageSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/lifecycle.png",
    imageAlt: "Launch and lifecycle ",
    imagePosition: "left",

    paragraphs: [
      "We support brands across the entire spectrum—from launch preparation and tactical planning to ongoing lifecycle management. ",
      "Our strategies are designed to be both comprehensive and flexible. Whether you need end-to-end support or targeted interventions at critical moments, we seamlessly plug in where it matters most.  ",
      "From preparing brands for US launches to enhancing brand presence at congress through interactive experiences and gamification, or transforming key touchpoints into immersive digital experiences, we tailor solutions to your needs from full-scale strategy to high-impact add-ons. "
    ],

    caseStudy: {
      name: "TRYVIO US Launch Case Study",
      projectId: "idorsia-tryvio-launch",
      buttonLabel: "Read the TRYVIO US Launch Case Study "
    }
  },

  {
    tagText: "Brand and business",
    imageSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/brandandbusiness.png",
    imageAlt: "Brand and business ",
    imagePosition: "right",

    paragraphs: [
      "We serve as an Agency of Record for emerging and mid-sized pharma brands—enabling brand launches, delivering practical, cost-effective strategies that drive consistent year-on-year growth  in the brand lifecycle",
      "Our approach is grounded in real-world market dynamics and commercial priorities, ensuring every strategic decision is actionable, efficient, and built for impact.",
      "By combining strategic thinking with executional agility, we help brands maximize value—achieving more through focused investments and smarter decision-making. "
    ],

    caseStudy: {
      name: "Elzonris AOR Case Study",
      projectId: "stemline-aor-elzonris",
      buttonLabel: "Read the Elzonris AOR Case Study "
    }
  },

  {
    tagText: "OMNICHANNEL",
    imageSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/Omnichannel.png",
    imageAlt: "OMNICHANNEL",
    imagePosition: "left",

    paragraphs: [
      "We bring together channels, content, and data into a connected brand experience ensuring every interaction feels relevant, timely, and consistent.",
      "Built on a strong understanding of HCPs, patients, and stakeholders, we map key journeys and identify the moments that influence decisions—aligning engagement across channels to improve reach and effectiveness."
    ],

    caseStudy: {
      name: "Stemline Omnichannel Case Study",
      projectId: "stemline-strategic-evolution",
      buttonLabel: "Read the Stemline Omnichannel Case Study"
    }
  },

  {
    tagText: "Measurement and Optimization",
    imageSrc: "https://d218mh3sadleh5.cloudfront.net/Website/Internal/Medtrix_2026/Image/mesurment.png",
    imageAlt: "Chart Image",
    imagePosition: "right",

    paragraphs: [
      "We help brands measure what matters most, translating data into clear insights that guide smarter decisions and improve performance over time. ",
      "From defining the right KPIs to tracking engagement across channels, we ensure every activity is aligned to meaningful outcomes and business goals, through custom-built engines and dashboards."
    ]
  }
];

export const strategyConsulting = {
  name: "Pharmaceutical Strategy and Consulting",

  path: "/services/Strategy-Consulting/",

  serviceType: "Pharmaceutical Strategy and Consulting",

  description: strategyParagraphs.join(" ").trim(),

  audience: "Pharmaceutical and life sciences companies",

  sections: [
    {
      label: "Strategy and Consulting Capabilities",

      items: strategySections.map(section => ({
        title: section.tagText,
        points: section.paragraphs
      }))
    }
  ],

  caseStudies: strategySections
    .filter(section => section.caseStudy)
    .map(section => ({
      name: section.caseStudy.name,
      path: `/our-work/?project=${encodeURIComponent(
        section.caseStudy.projectId
      )}`
    }))
};