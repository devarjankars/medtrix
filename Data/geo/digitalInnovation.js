import { projects } from "@/Data/project";

// Filter existing Digital Innovation projects
export const digitalProjects = projects.filter(
  (project) =>
    project.category.toUpperCase() === "DIGITAL INNOVATION"
);

// Digital Innovation GEO data
export const digitalInnovation = {

  name: "Digital Innovation and Immersive Experiences",

  path: "/services/digital-innovation/",

  serviceType: "Healthcare Digital Innovation",

  description:
    "MedTrix creates immersive healthcare experiences through AR, VR, interactive platforms, mobile apps, and digital engagement solutions.",

  audience:
    "Pharmaceutical and life sciences companies",

  caseStudies: digitalProjects.map((project) => ({

    name: project.title,

    path:
      `/services/digital-innovation/?project=${encodeURIComponent(project.id)}`

  }))
};