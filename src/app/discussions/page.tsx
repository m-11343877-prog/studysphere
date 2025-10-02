// src/app/discussions/page.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search, Loader2 } from "lucide-react";
import DiscussionCard from "@/components/discussion-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";
import { getDiscussions } from "@/lib/firestore-service";
import { type Discussion } from "@/lib/types";
import { useState, useEffect } from "react";

export default function DiscussionsPage() {
  const { t } = useTranslation();
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiscussions = async () => {
        setLoading(true);
        try {
            const fetchedDiscussions = await getDiscussions();
            setDiscussions(fetchedDiscussions);
        } catch (error) {
            console.error("Failed to fetch discussions", error);
        } finally {
            setLoading(false);
        }
    };
    fetchDiscussions();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
          {t('discussions.title')}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('discussions.description')}
        </p>
      </header>

      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder={t('discussions.search_placeholder')} className="pl-12 rounded-full py-6" />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Select>
            <SelectTrigger className="w-full md:w-[180px] rounded-full py-6">
              <SelectValue placeholder={t('discussions.filter_placeholder')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('discussions.category_all')}</SelectItem>
              <SelectItem value="spm-prep">{t('discussions.category_spm_prep')}</SelectItem>
              <SelectItem value="resource-sharing">{t('discussions.category_resource_sharing')}</SelectItem>
              <SelectItem value="activities-events">{t('discussions.category_activities_events')}</SelectItem>
              <SelectItem value="general">{t('discussions.category_general')}</SelectItem>
            </SelectContent>
          </Select>
          <Button asChild className="w-full md:w-auto rounded-full py-6">
            <Link href="/discussions/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              {t('discussions.new_discussion_button')}
            </Link>
          </Button>
        </div>
      </div>
      
      {loading ? (
         <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {discussions.map((discussion) => (
            <DiscussionCard key={discussion.id} discussion={discussion} />
            ))}
            {discussions.length === 0 && (
                <div className="text-center py-16 border-dashed border-2 rounded-lg col-span-full">
                    <h2 className="text-xl font-semibold">{t('discussions.no_discussions_title')}</h2>
                    <p className="text-muted-foreground mt-2">{t('discussions.no_discussions_description')}</p>
                </div>
            )}
        </div>
      )}
    </div>
  );
}
