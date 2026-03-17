import { notFound } from "next/navigation";
import { readFileSync, existsSync } from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { flattenedDocs } from "@/lib/docs";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

interface DocsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: DocsPageProps) {
  const { slug } = await params;
  return {
    title: `${slug} - next-supa-utils Documentation`
  };
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params;
  
  const currentPath = `/docs/${slug}`;
  const currentIndex = flattenedDocs.findIndex(doc => doc.href === currentPath);
  const prevDoc = currentIndex > 0 ? flattenedDocs[currentIndex - 1] : null;
  const nextDoc = currentIndex !== -1 && currentIndex < flattenedDocs.length - 1 ? flattenedDocs[currentIndex + 1] : null;

  const filePath = path.join(process.cwd(), "content/docs", `${slug}.md`);
  
  if (!existsSync(filePath)) {
    notFound();
  }

  const content = readFileSync(filePath, "utf-8");

  return (
    <div className="mx-auto w-full min-w-0 max-w-3xl pb-24">
      <article className="prose prose-slate dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </article>

      <div className="mt-16 flex flex-row items-center justify-between border-t pt-8">
        {prevDoc ? (
          <Link
            href={prevDoc.href}
            className={cn(buttonVariants({ variant: "outline" }), "h-auto px-4 py-3 flex items-center gap-2")}
          >
            <ChevronLeft className="h-4 w-4" />
            <div className="flex flex-col items-start px-2 py-1">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Previous</span>
              <span>{prevDoc.title}</span>
            </div>
          </Link>
        ) : <div />}

        {nextDoc ? (
          <Link
            href={nextDoc.href}
            className={cn(buttonVariants({ variant: "outline" }), "h-auto px-4 py-3 flex items-center gap-2")}
          >
            <div className="flex flex-col items-end px-2 py-1">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Next</span>
              <span>{nextDoc.title}</span>
            </div>
            <ChevronRight className="h-4 w-4" />
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
