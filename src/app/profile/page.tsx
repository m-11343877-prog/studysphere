// src/app/profile/page.tsx
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dummyUsers, dummyPosts } from "@/lib/dummy-data";
import PostCard from "@/components/post-card";
import { Separator } from "@/components/ui/separator";
import { User, Edit } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

export default function ProfilePage() {
  const { t } = useTranslation();
  const user = dummyUsers[0]; // Mocking the logged-in user
  const userPosts = dummyPosts.filter(post => post.author.id === user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8 overflow-hidden">
        <div className="h-32 bg-primary/20 relative">
             <Image src="https://picsum.photos/seed/profilebg/1200/300" alt="Profile banner" fill className="object-cover"/>
        </div>
        <CardContent className="p-6 pt-0">
          <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-20 space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="relative h-32 w-32 sm:h-40 sm:w-40 rounded-full border-4 border-card shadow-lg">
                <Image
                src={user.avatarUrl}
                alt={user.name}
                fill
                className="rounded-full object-cover"
                data-ai-hint="person portrait"
                />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
              <p className="text-muted-foreground capitalize flex items-center justify-center sm:justify-start gap-2">
                <User className="h-4 w-4" />
                {user.role}
              </p>
            </div>
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              {t('profile.edit_profile_button')}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>{t('profile.about_me_title')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('profile.about_me_content')}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>{t('profile.interests_title')}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    <Badge>{t('profile.interest_gamification')}</Badge>
                    <Badge>{t('profile.interest_active_learning')}</Badge>
                    <Badge>{t('profile.interest_biology')}</Badge>
                    <Badge>{t('profile.interest_chemistry')}</Badge>
                    <Badge>{t('profile.interest_edtech')}</Badge>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold font-headline mb-4">{t('profile.my_contributions_title')} ({userPosts.length})</h2>
            <Separator className="mb-6"/>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {userPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
            {userPosts.length === 0 && (
                <p className="text-muted-foreground text-center py-8">{t('profile.no_contributions')}</p>
            )}
        </div>
      </div>
    </div>
  );
}