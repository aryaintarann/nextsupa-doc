import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, Github, Package } from 'lucide-react';
import { ReactNode } from 'react';
import { DocsSidebarNav, MobileNav } from '@/components/docs-sidebar-nav';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center gap-4 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger className="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-10 w-10">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </SheetTrigger>
              <SheetContent side="left" className="w-[240px] sm:w-[300px] pr-0">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <MobileNav />
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex w-full items-center gap-4 md:gap-8">
            <Link href="/" className="flex items-center space-x-2 font-bold hover:text-foreground/80 transition-colors">
              <span className="hidden sm:inline-block">next-supa-utils</span>
              <span className="sm:inline-block md:hidden">Docs</span>
            </Link>
            <div className="flex flex-1 items-center justify-end space-x-4">
              <nav className="flex items-center space-x-2">
                <Link href="https://github.com/aryaintarann/next-supa-utils" target="_blank" rel="noreferrer">
                  <Button variant="ghost" size="icon">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </Button>
                </Link>
                <Link href="https://npmjs.com/package/next-supa-utils" target="_blank" rel="noreferrer">
                  <Button variant="ghost" size="icon">
                    <Package className="h-5 w-5" />
                    <span className="sr-only">NPM</span>
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content & Sidebar */}
      <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 px-4 sm:px-8 max-w-7xl mx-auto">
        <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block overflow-y-auto pt-6 pr-4 border-r">
          <DocsSidebarNav />
        </aside>
        <main className="relative py-6 lg:gap-10 lg:py-8 w-full">
          <div className="mx-auto w-full min-w-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
