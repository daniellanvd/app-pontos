'use client';

import { createContext, useContext, type ReactNode } from 'react';

import type { Project } from '@/lib/project';

/** O que do projeto pode aparecer em qualquer tela: nome, frase, contato e logomarca. */
export type ProjectIdentity = Pick<
  Project,
  'name' | 'tagline' | 'contactEmail' | 'logo'
>;

const ProjectContext = createContext<ProjectIdentity | null>(null);

interface ProjectProviderProps {
  project: ProjectIdentity;
  children: ReactNode;
}

export const ProjectProvider = ({ project, children }: ProjectProviderProps) => (
  <ProjectContext value={project}>{children}</ProjectContext>
);

/** Em componente do servidor, use getProject(), de src/server/queries/project.ts. */
export const useProject = () => {
  const project = useContext(ProjectContext);
  if (!project) {
    throw new Error('useProject precisa estar dentro de ProjectProvider.');
  }
  return project;
};
