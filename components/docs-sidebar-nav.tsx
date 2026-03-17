"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { docsConfig } from '@/lib/docs';

export function DocsSidebarNav() {
  const pathname = usePathname();

  return (
    <div className="w-full space-y-6">
      {docsConfig.map((group, groupIdx) => (
        <div key={groupIdx} className="pb-4">
          <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold tracking-tight">
            {group.title}
          </h4>
          <div className="grid grid-flow-row auto-rows-max text-sm">
            {group.items.map((item, itemIdx) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={itemIdx}
                  href={item.href}
                  className={cn(
                    "group flex w-full items-center rounded-md border border-transparent px-2 py-1.5 hover:underline",
                    isActive 
                      ? "font-medium text-foreground bg-muted" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MobileNav() {
  return (
    <div className="flex flex-col gap-4 py-4 px-4">
      <Link href="/" className="flex items-center space-x-2 font-bold">
        <span>next-supa-utils</span>
      </Link>
      <div className="mt-4">
        <DocsSidebarNav />
      </div>
    </div>
  );
}
