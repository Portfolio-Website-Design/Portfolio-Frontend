import { apiRequest, assetUrl } from "./api";

export type Experience = {
  id: number;
  company: string;
  role: string;
  description: string;
  period: string;
  sortOrder: number;
};

export type Skill = {
  id: number;
  name: string;
  category: string;
  sortOrder: number;
};

export type Education = {
  id: number;
  degree: string;
  school: string;
  description: string;
  period: string;
  sortOrder: number;
};

export type ProjectDetail = {
  label: string;
  value: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  objectives: string;
  stack: string[];
  features: string[];
  details: ProjectDetail[];
  githubUrl: string | null;
  liveUrl: string | null;
  imageUrl: string | null;
  sortOrder: number;
};

export function splitStack(stack: string[]) {
  const items = stack.flatMap((entry) => entry.split(/[,;\n]/));
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
}

export type PortfolioData = {
  profile: { photoUrl: string | null };
  experiences: Experience[];
  skills: Skill[];
  education: Education[];
  projects: Project[];
};

const IMAGE_WAIT_MS = 2500;

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = image.onerror = () => resolve();
    image.src = src;
  });
}

export async function fetchPortfolio() {
  const data = await apiRequest<PortfolioData>("/api/portfolio");
  const images = [data.profile.photoUrl, ...data.projects.map((project) => project.imageUrl)]
    .map(assetUrl)
    .filter((src): src is string => src !== null);
  // A slow image must not hold the whole page back.
  await Promise.race([
    Promise.all(images.map(preloadImage)),
    new Promise((resolve) => setTimeout(resolve, IMAGE_WAIT_MS)),
  ]);
  return data;
}

export type ProjectImage = { id: string; url: string };

export function fetchProjectImages(id: number) {
  return apiRequest<ProjectImage[]>(`/api/portfolio/projects/${id}/images`);
}

export function fetchProject(id: number) {
  return apiRequest<Project>(`/api/portfolio/projects/${id}`);
}
