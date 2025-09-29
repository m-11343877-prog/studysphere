// src/app/profile/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PostCard from "@/components/post-card";
import { Separator } from "@/components/ui/separator";
import { User, Edit, Award, School, Loader2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useAuth } from "@/contexts/auth-context";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { getPostsByAuthor } from "@/lib/firestore-service";
import type { Post } from "@/lib/types";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { user, updateUser, isLoggedIn, loading: authLoading } = useAuth();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [aboutMe, setAboutMe] = useState(user?.aboutMe || "");
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);
  
  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName);
      setAvatarUrl(user.avatarUrl);
      setAboutMe(user.aboutMe || "");
      
      setPostsLoading(true);
      getPostsByAuthor(user.id).then(posts => {
        setUserPosts(posts);
        setPostsLoading(false);
      });
    }
  }, [user]);

  if (authLoading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!isLoggedIn || !user) {
    // Or a loading spinner, or redirect
    return <p className="text-center p-8">Please log in to view your profile.</p>;
  }

  const handleSave = () => {
    // TODO: Update user profile in Firestore
    updateUser({ displayName, avatarUrl, aboutMe });
    setIsEditDialogOpen(false);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };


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
                alt={user.displayName}
                fill
                className="rounded-full object-cover"
                data-ai-hint="person portrait"
                />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-bold font-headline">{user.displayName}</h1>
              <p className="text-muted-foreground">{user.name}</p>
               <div className="flex items-center justify-center sm:justify-start gap-4 mt-1">
                <p className="text-muted-foreground capitalize flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {user.role}
                </p>
                {user.school && (
                    <p className="text-muted-foreground flex items-center gap-2">
                        <School className="h-4 w-4" />
                        {user.school}
                    </p>
                )}
              </div>
               <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                <Award className="h-5 w-5 text-yellow-500" />
                <span className="font-bold text-lg">{user.points} {t('profile.points')}</span>
              </div>
            </div>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(true)}>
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
                    <p className="text-muted-foreground">{user.aboutMe || t('profile.no_about_me')}</p>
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
            {postsLoading ? (
                 <div className="text-muted-foreground text-center py-8"><Loader2 className="h-6 w-6 animate-spin mx-auto"/></div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {userPosts.length > 0 ? userPosts.map(post => (
                        <PostCard key={post.id} post={post} />
                    )) : (
                        <p className="text-muted-foreground text-center py-8 col-span-full">{t('profile.no_contributions')}</p>
                    )}
                </div>
            )}
        </div>
      </div>
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('profile.edit_dialog.title')}</DialogTitle>
            <DialogDescription>{t('profile.edit_dialog.description')}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="real-name">{t('profile.edit_dialog.real_name_label')}</Label>
              <Input id="real-name" value={user.name} disabled />
              <p className="text-xs text-muted-foreground">{t('profile.edit_dialog.real_name_description')}</p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="display-name">{t('profile.edit_dialog.display_name_label')}</Label>
              <Input
                id="display-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="about-me">{t('profile.about_me_title')}</Label>
              <Textarea
                id="about-me"
                value={aboutMe}
                onChange={(e) => setAboutMe(e.target.value)}
                placeholder={t('profile.edit_dialog.about_me_placeholder')}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="avatar">{t('profile.edit_dialog.avatar_label')}</Label>
              <div className="flex items-center gap-4">
                 <Avatar className="h-16 w-16">
                    <AvatarImage src={avatarUrl} />
                    <AvatarFallback>{displayName.charAt(0)}</AvatarFallback>
                </Avatar>
                <Input id="avatar" type="file" onChange={handleFileChange} className="max-w-xs" accept="image/*" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">{t('profile.edit_dialog.cancel_button')}</Button>
            </DialogClose>
            <Button onClick={handleSave}>{t('profile.edit_dialog.save_button')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
