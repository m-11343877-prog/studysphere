// src/app/client-layout.tsx
"use client";

import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, language } = useSettings();
  return (
      <div
        className={cn(
          'min-h-screen bg-background font-body antialiased',
           theme
        )}
        key={`${theme}-${language}`} // Force re-render on language change
      >
        <div className="flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
        </div>
        <Toaster />
      </div>
  );
}
