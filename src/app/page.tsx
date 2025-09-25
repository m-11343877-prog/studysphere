// src/app/page.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Lightbulb, BookCopy } from "lucide-react";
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
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary">
                    {t('home.title')}
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    {t('home.description')}
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-2">
                  <form className="flex space-x-2">
                    <Input
                      type="text"
                      placeholder={t('home.search_placeholder')}
                      className="max-w-lg flex-1"
                    />
                    <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      {t('home.filters_button')}
                    </Button>
                  </form>
                </div>
                 <Button asChild className="w-fit signup-button">
                  <Link href="/signup">
                    {t('home.cta_button')} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <Image
                src="https://picsum.photos/seed/hero/600/400"
                width="600"
                height="400"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                data-ai-hint="collaboration students"
              />
            </div>
          </div>
        </section>
        
        <section id="posts" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="bg-blue-100/50 dark:bg-blue-900/20">
                <CardHeader>
                  <CardTitle>{t('home.tabs.all')}</CardTitle>
                  <CardDescription>Lihat semua kandungan.</CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-yellow-100/50 dark:bg-yellow-900/20">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-200 p-2 rounded-full">
                      <Lightbulb className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div>
                      <CardTitle>{t('home.tabs.methods')}</CardTitle>
                      <CardDescription>{t('home.tabs.methods_description')}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
              <Card className="bg-green-100/50 dark:bg-green-900/20">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-200 p-2 rounded-full">
                      <BookCopy className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <CardTitle>{t('home.tabs.knowledge')}</CardTitle>
                      <CardDescription>{t('home.tabs.knowledge_description')}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
            
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {dummyPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12 font-headline">{t('home.featured_contribution.title')}</h2>
                <div className="grid gap-8 lg:grid-cols-2">
                    <Image 
                        src={featuredPost.imageUrl}
                        alt={featuredPost.title}
                        width={600}
                        height={400}
                        className="rounded-lg object-cover w-full aspect-video"
                        data-ai-hint={featuredPost.imageHint}
                    />
                    <div className="flex flex-col justify-center space-y-4">
                        <Badge className="w-fit">{featuredPost.subject}</Badge>
                        <h3 className="text-2xl font-bold font-headline">{featuredPost.title}</h3>
                        <p className="text-muted-foreground line-clamp-3">{featuredPost.content}</p>
                        <div className="flex items-center gap-2">
                            <Avatar>
                                <AvatarImage src={featuredPost.author.avatarUrl} />
                                <AvatarFallback>{featuredPost.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold">{featuredPost.author.name}</span>
                        </div>
                        <Button asChild variant="link" className="p-0 h-fit w-fit">
                            <Link href={`/posts/${featuredPost.id}`}>
                                {t('home.featured_contribution.read_more')} <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
