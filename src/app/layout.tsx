// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './client-layout';
import { AuthProvider } from '@/contexts/auth-context';
import { SettingsProvider } from '@/contexts/settings-context';

export const metadata: Metadata = {
  title: 'EduNation Connect',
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
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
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
