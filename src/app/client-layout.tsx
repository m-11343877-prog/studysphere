// src/app/client-layout.tsx
"use client";

import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";
import { usePathname } from "next/navigation";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, language } = useSettings();
  const pathname = usePathname();
  const authPages = ['/login', '/signup', '/interests'];
  const showHeader = !authPages.includes(pathname);

  return (
      <div
        className={cn(
          'min-h-screen bg-background font-body antialiased',
           theme
        )}
        key={`${theme}-${language}`} // Force re-render on language change
      >
        <div className="flex flex-col">
            {showHeader && <Header />}
            <main className="flex-1">{children}</main>
        </div>
        <Toaster />
      </div>
  );
}
