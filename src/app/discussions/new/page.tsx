// src/app/discussions/new/page.tsx
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function NewDiscussionRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the new unified login page which contains the signup form
    router.replace('/discussions');
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Redirecting to discussions page...</p>
    </div>
  );
}
