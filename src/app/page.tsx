// src/app/page.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Lightbulb, BookCopy, Zap, Star } from "lucide-react";
import PostCard from "@/components/post-card";
import { dummyPosts } from "@/lib/dummy-data";
import { useTranslation } from "@/hooks/use-translation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { t } = useTranslation();
  const featuredPost = dummyPosts[0];

  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-4 sm:p-6 md:p-8 bg-muted/50">
      <div className="w-full max-w-6xl bg-card rounded-3xl shadow-lg p-6 sm:p-8 md:p-12">
        <header className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-full">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="#4285F4"/>
                        <path d="M12 6C9.24 6 7 8.24 7 11C7 12.75 7.97 14.25 9.5 15.18V18H14.5V15.18C16.03 14.25 17 12.75 17 11C17 8.24 14.76 6 12 6ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14Z" fill="#4285F4"/>
                    </svg>
                </div>
                <span className="font-bold text-lg text-foreground">EduNation Connect</span>
            </div>
            <Button asChild className="rounded-full font-bold signup-button">
                <Link href="/signup">{t('header.signup')}</Link>
            </Button>
        </header>

        <main>
          <section className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 font-headline">
              {t('home.title')}
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
              {t('home.description')}
            </p>
          </section>

          <section className="mb-12">
            <div className="w-full max-w-xl mx-auto">
              <form className="flex items-center gap-2 p-2 bg-muted rounded-full shadow-inner">
                <Search className="h-5 w-5 text-gray-400 ml-3" />
                <Input
                  type="text"
                  placeholder={t('home.search_placeholder_new')}
                  className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
                />
                <Button type="submit" className="rounded-full px-6">
                  {t('home.search_button')}
                </Button>
              </form>
            </div>
          </section>
          
          <section className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/" className="block hover:scale-105 transition-transform duration-200">
                <Card className="p-6 flex flex-col items-center justify-center text-center bg-blue-50 border-blue-200 h-full">
                    <CardTitle className="font-bold text-blue-900">{t('home.tabs.all')}</CardTitle>
                </Card>
              </Link>
              <Link href="/" className="block hover:scale-105 transition-transform duration-200">
                <Card className="p-6 flex flex-col items-center justify-center text-center bg-yellow-50 border-yellow-200 h-full">
                    <Lightbulb className="h-8 w-8 text-yellow-500 mb-2" />
                    <CardTitle className="font-bold text-yellow-900">{t('home.tabs.methods')}</CardTitle>
                    <CardDescription className="text-sm">Contoh: Cara-cara mengajar matematik menggunakan permainan</CardDescription>
                </Card>
              </Link>
              <Link href="/" className="block hover:scale-105 transition-transform duration-200">
                <Card className="p-6 flex flex-col items-center justify-center text-center bg-green-50 border-green-200 h-full">
                    <BookCopy className="h-8 w-8 text-green-500 mb-2" />
                    <CardTitle className="font-bold text-green-900">{t('home.tabs.knowledge')}</CardTitle>
                    <CardDescription className="text-sm">Contoh: Ringkasan tentang proses fotosintesis</CardDescription>
                </Card>
              </Link>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Star className="h-6 w-6 text-yellow-500" />
                    <h2 className="text-xl font-bold text-foreground">{t('home.weekly_highlight_title')}</h2>
                </div>
                <Button variant="link" asChild>
                    <Link href="#">{t('home.see_more_link')} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dummyPosts.slice(3, 6).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

          <section className="mt-12">
            <div className="flex items-center gap-2 mb-4">
               <Zap className="h-6 w-6 text-orange-500" />
               <h2 className="text-xl font-bold text-foreground">{t('home.trending_title')}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dummyPosts.slice(0, 3).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

        </main>
      </div>

       <Button asChild className="fixed bottom-8 right-8 rounded-full h-16 w-auto p-4 shadow-lg flex items-center gap-3 signup-button">
         <Link href="/share">
          <Lightbulb className="h-6 w-6" />
          <span className="font-bold text-base">{t('home.share_idea_button')}</span>
         </Link>
       </Button>
    </div>
  );
}
