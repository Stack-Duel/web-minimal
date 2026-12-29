import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProblem } from "@/features/problems/api/get-problem";
import { ProblemOverview } from "@/features/problems/detail/problem-overview";
import { ProblemOverviewSkeleton } from "@/features/problems/detail/problem-overview-skeleton";
import { problemDescription } from "@/features/problems/seo/problem-metadata";
import { ProblemSubmissions } from "@/features/submissions/list/problem-submissions";
import { PageHeader } from "@/shared/layout/page-header";
import { links } from "@/shared/links";
import { JsonLd } from "@/shared/seo/json-ld";
import { absoluteUrl, openGraph } from "@/shared/seo/site";
import { Skeleton } from "@/shared/ui/skeleton";

type ProblemPageProps = PageProps<"/problems/[slug]">;

export async function generateMetadata({
  params,
}: ProblemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const problem = await getProblem(slug).catch(() => null);

  if (!problem) {
    return { title: "Problem" };
  }

  const description = problemDescription(problem);
  return {
    title: problem.title,
    description,
    alternates: { canonical: links.problem(slug) },
    openGraph: { ...openGraph, title: problem.title, description },
  };
}

async function ProblemSlug({ params }: Pick<ProblemPageProps, "params">) {
  return (await params).slug;
}

async function ProblemContent({ params }: Pick<ProblemPageProps, "params">) {
  const { slug } = await params;
  const problem = await getProblem(slug);

  if (!problem) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={{
          "@type": "LearningResource",
          name: problem.title,
          description: problemDescription(problem),
          url: absoluteUrl(links.problem(problem.slug)),
          learningResourceType: "Coding problem",
          educationalLevel: problem.difficultyTier,
          keywords: problem.tags,
          isAccessibleForFree: true,
        }}
      />
      <ProblemOverview problem={problem} />
      <ProblemSubmissions slug={problem.slug} />
    </>
  );
}

export default function ProblemPage({ params }: ProblemPageProps) {
  return (
    <>
      <PageHeader
        parents={[{ name: "Problems", href: links.problems }]}
        current={
          <Suspense fallback={<Skeleton className="h-4 w-32" />}>
            <ProblemSlug params={params} />
          </Suspense>
        }
      />
      <main className="flex flex-col gap-4 px-2 pb-2 md:px-4 md:pb-4">
        <Suspense fallback={<ProblemOverviewSkeleton />}>
          <ProblemContent params={params} />
        </Suspense>
      </main>
    </>
  );
}
