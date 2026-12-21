import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PROJECT_CASES, getProjectCaseBySlug } from '@/data/projectCases';
import { PROJECTS } from '@/data/projects';
import { ProjectCaseView } from '@/components/ProjectCaseView';

export function generateStaticParams() {
  return PROJECT_CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseData = getProjectCaseBySlug(slug);
  const project = PROJECTS.find((p) => p.id === caseData?.projectId);
  if (!caseData || !project) return {};

  return {
    title: `${project.title} — Estéfano Zappa`,
    description: caseData.problem.es,
    alternates: { canonical: `/projects/${slug}/` },
  };
}

export default async function ProjectCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECT_CASES.findIndex((c) => c.slug === slug);
  const caseData = idx >= 0 ? PROJECT_CASES[idx] : undefined;
  const project = PROJECTS.find((p) => p.id === caseData?.projectId);

  if (!caseData || !project) {
    notFound();
  }

  const nextCaseMeta = PROJECT_CASES[(idx + 1) % PROJECT_CASES.length];
  const nextProject = nextCaseMeta ? PROJECTS.find((p) => p.id === nextCaseMeta.projectId) : undefined;

  return (
    <ProjectCaseView
      project={project}
      caseData={caseData}
      nextCase={
        nextCaseMeta && nextProject
          ? { slug: nextCaseMeta.slug, title: nextProject.title, titleEn: nextProject.titleEn }
          : null
      }
    />
  );
}
