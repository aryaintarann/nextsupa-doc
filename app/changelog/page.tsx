import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { Package, Github, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buttonVariants } from '@/components/ui/button-variants';
import { flattenedDocs } from '@/lib/docs';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Changelog - next-supa-utils'
}

export default async function ChangelogPage() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://example.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'example_anon_key',
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
      }
    }
  );

  const { data: changelogs, error } = await supabase
    .from('changelogs')
    .select('*')
    .order('created_at', { ascending: false });

  const currentIndex = flattenedDocs.findIndex(doc => doc.href === "/changelog");
  const prevDoc = currentIndex > 0 ? flattenedDocs[currentIndex - 1] : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center gap-4 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="flex w-full items-center gap-4 md:gap-8">
            <Link href="/" className="flex items-center space-x-2 font-bold hover:text-foreground/80 transition-colors">
              <span>next-supa-utils</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
              <Link href="/docs/getting-started" className="transition-colors hover:text-foreground/80 text-foreground/60">Documentation</Link>
              <Link href="/changelog" className="transition-colors hover:text-foreground/80 text-foreground">Changelog</Link>
            </nav>
            <div className="flex flex-1 items-center justify-end space-x-4">
              <nav className="flex items-center space-x-2">
                <Link href="https://github.com/aryaintarann/next-supa-utils" target="_blank" rel="noreferrer">
                  <Button variant="ghost" size="icon">
                    <Github className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="https://npmjs.com/package/next-supa-utils" target="_blank" rel="noreferrer">
                  <Button variant="ghost" size="icon">
                    <Package className="h-5 w-5" />
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-3xl mx-auto py-12 px-4 sm:px-8 pb-24">
        <h1 className="text-4xl font-extrabold mb-8">Changelog</h1>
        
        {error && (
          <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-8">
            Error fetching changelogs: {error.message}
          </div>
        )}

        <div className="space-y-12">
          {changelogs && changelogs.map((log: { id: string, title: string, version: string, created_at: string, content: string }) => (
            <div key={log.id} className="border-b pb-12 last:border-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">{log.title}</h2>
                <div className="flex items-center gap-3">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {log.version}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {new Date(log.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <article className="prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{log.content}</ReactMarkdown>
              </article>
            </div>
          ))}

          {!changelogs?.length && !error && (
            <p className="text-muted-foreground">No changelogs available yet.</p>
          )}
        </div>

        <div className="mt-16 flex flex-row items-center justify-between border-t pt-8">
          {prevDoc ? (
            <Link
              href={prevDoc.href}
              className={cn(buttonVariants({ variant: "outline" }), "flex items-center gap-2")}
            >
              <ChevronLeft className="h-4 w-4" />
              <div className="flex flex-col items-start px-2 py-1">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Previous</span>
                <span>{prevDoc.title}</span>
              </div>
            </Link>
          ) : <div />}
          <div />
        </div>
      </main>
    </div>
  );
}
