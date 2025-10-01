// src/app/client-layout.tsx
"use client";

import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import AppSidebar from "@/components/layout/app-sidebar";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, language } = useSettings();
  const { isLoggedIn } = useAuth();
  const pathname = usePathname();
  
  const authPages = ['/login', '/signup', '/interests'];
  const isAuthPage = authPages.includes(pathname);
  const showAppLayout = isLoggedIn && !isAuthPage;

  if (showAppLayout) {
    return (
       <div
        className={cn('min-h-screen bg-background font-body antialiased')}
        key={`${theme}-${language}`}
      >
        <Header />
        <div className="p-4 sm:p-6 md:p-8">
            {children}
        </div>
        <Toaster />
      </div>
    )
  }

  return (
      <div
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          isAuthPage && "flex items-center justify-center"
        )}
        key={`${theme}-${language}`} // Force re-render on language change
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Toaster />
      </div>
  );
}
