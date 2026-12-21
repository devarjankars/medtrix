import { projects } from "@/Data/project";

export const filters = [
  "COMMERCIAL SOLUTIONS",
  "MEDICAL AFFAIRS",
  "DIGITAL INNOVATION",
  "STRATEGY AND CONSULTING",
];

export const ourWork = {

  name: "Our Work",

  path: "/our-work/",

  description:
    "Explore our portfolio of life sciences projects, showcasing strategy, creativity, and impact.",

  items: filters.flatMap(filter =>

    projects
      .filter(
        project =>
          project.category.toUpperCase() === filter
      )
      .map(project => ({

        type: "CreativeWork",

        name: project.title,

        path: `/our-work/?project=${encodeURIComponent(
          project.id
        )}`

      }))

  )
};

export function createWorkCollection({
  category,
  name,
  path,
  description
}) {

  return {

    name,

    path,

    description,

    items: projects
      .filter(
        project =>
          project.category.toUpperCase() === category
      )
      .map(project => ({

        type: "CreativeWork",

        name: project.title,

        path: `/our-work/?project=${encodeURIComponent(
          project.id
        )}`

      }))
  };
}

export const commercialWork = createWorkCollection({

  category: "COMMERCIAL SOLUTIONS",

  name: "Commercial Solutions Case Studies",

  path: "/our-work/commercial-solutions/",

  description:
    "Explore MedTrix commercial solutions case studies covering modular content enablement, 3D medical animation, augmented reality, HCP education and high-volume content production."

});

export const medicalAffairsWork = createWorkCollection({

  category: "MEDICAL AFFAIRS",

  name: "Medical Affairs Case Studies",

  path: "/our-work/medical-affairs/",

  description:
    "Explore MedTrix medical affairs case studies covering scientific engagement, congress communications, portfolio and pipeline initiatives, and clinical outreach intelligence."

});

export const digitalInnovationWork = createWorkCollection({

  category: "DIGITAL INNOVATION",

  name: "Digital Innovation Case Studies",

  path: "/our-work/digital-innovation/",

  description:
    "Explore MedTrix digital innovation case studies covering interactive HCP engagement, 3D anatomy applications, scientific visualization, virtual reality, augmented reality and AI-assisted content creation."

});

export const strategyConsultingWork = createWorkCollection({

  category: "STRATEGY AND CONSULTING",

  name: "Strategy and Consulting Case Studies",

  path: "/our-work/strategy-and-consulting/",

  description:
    "Explore MedTrix pharmaceutical strategy and consulting case studies covering brand strategy, US launch planning and Agency of Record partnerships."

});