import { Project } from '@/interfaces/project';
import { projectData } from './project-data';

export function getProjectSlugs() {
  return projectData.map((project) => project.slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectData.find((project) => project.slug === slug);
}

export function getAllProjects(): Project[] {
  const slugs = getProjectSlugs();
  const projects = slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => project !== undefined)
    // sort projects by date in descending order
    .sort((project1, project2) => (project1.date > project2.date ? -1 : 1));
  return projects;
}
