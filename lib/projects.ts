import projectsData from "@/content/projects.json";

export type Project = {
  slug: string;
  name: string;
  code: string;
  city: string;
  state: string;
  status: string;
  capacityKw: number;
  capacityLabel: string;
  partnerAcres: number;
  solarAcres: number;
  agUse: string;
  demonstrates: string;
  description: string;
  images: string[];
  coords: {
    lat: number | null;
    lng: number | null;
  };
};

export const projects = projectsData as Project[];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRemainingAgriculturalAcres(project: Project) {
  return project.partnerAcres - project.solarAcres;
}
