// src/app/page.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search } from "lucide-react";
import PostCard from "@/components/post-card";
import { dummyPosts } from "@/lib/dummy-data";
import { useTranslation } from "@/hooks/use-translation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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

        <section id="posts" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <Tabs defaultValue="all" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="grid grid-cols-3 w-full max-w-lg">
                  <TabsTrigger value="all">{t('home.tabs.all')}</TabsTrigger>
                  <TabsTrigger value="methods">{t('home.tabs.methods')}</TabsTrigger>
                  <TabsTrigger value="knowledge">{t('home.tabs.knowledge')}</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all">
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {dummyPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="methods">
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {dummyPosts.filter(p => p.type === 'method').map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="knowledge">
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {dummyPosts.filter(p => p.type === 'knowledge').map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
}
