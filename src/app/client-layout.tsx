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
  const isAuthPage = authPages.includes(pathname);

  return (
      <div
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          isAuthPage && "flex items-center justify-center"
        )}
        data-theme={theme}
        key={`${theme}-${language}`}
      >
        {!isAuthPage && <Header />}
        <main className="flex-1 w-full">{children}</main>
        <Toaster />
      </div>
  );
}
