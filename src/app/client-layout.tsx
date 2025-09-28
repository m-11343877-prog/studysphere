// src/app/client-layout.tsx
"use client";

import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/layout/app-sidebar";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, language } = useSettings();
  return (
    <SidebarProvider>
      <div
        className={cn(
          'min-h-screen bg-background font-body antialiased',
           theme
        )}
        key={`${theme}-${language}`} // Force re-render on language change
      >
        <AppSidebar />
        <Header />
        <SidebarInset>
            <main>{children}</main>
        </SidebarInset>
        <Toaster />
      </div>
    </SidebarProvider>
  );
}
