// src/app/share/page.tsx
"use client";

import ContentModerationForm from "@/components/content-moderation-form";
import { useTranslation } from "@/hooks/use-translation";

export default function SharePage() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
          {t('share.title')}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t('share.description')}
        </p>
      </div>
      <ContentModerationForm />
    </div>
  );
}