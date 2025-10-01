// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import { cn } from '@/lib/utils';
import { SettingsProvider } from '@/contexts/settings-context';
import ClientLayout from './client-layout';
import { AuthProvider } from '@/contexts/auth-context';

export const metadata: Metadata = {
  title: 'StudySphere',
  description: 'A platform for students and teachers to share knowledge and collaborate.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SettingsProvider>
          <AuthProvider>
              <ClientLayout>
                  {children}
              </ClientLayout>
          </AuthProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
