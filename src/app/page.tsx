// src/app/page.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Filter, Search } from "lucide-react";
import PostCard from "@/components/post-card";
import { dummyPosts } from "@/lib/dummy-data";
import { useTranslation } from "@/hooks/use-translation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  const { t } = useTranslation();
  const teachingMethods = dummyPosts.filter(p => p.type === 'method');
  const knowledgePosts = dummyPosts.filter(p => p.type === 'knowledge');
  const featuredPost = dummyPosts[2]; // Using post-3 as the featured one

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-6">
          <div className="md:w-1/2 text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
              {t('home.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              {t('home.description')}
            </p>
            <p className="text-md text-muted-foreground/80 mt-2">
              {t('home.tagline')}
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="https://picsum.photos/seed/hero/600/400"
              alt="Students and teachers collaborating"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
              data-ai-hint="students teachers collaborating"
            />
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="relative w-full mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder={t('home.search_placeholder')} 
              className="w-full pl-12 py-3 text-base rounded-full shadow-md" 
            />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="outline" className="w-full sm:w-auto rounded-full">
              <Filter className="mr-2 h-4 w-4 text-accent-foreground" />
              {t('home.filters_button')}
            </Button>
             <Button className="w-full sm:w-auto rounded-full bg-accent text-accent-foreground hover:bg-accent/90">
                {t('home.cta_button')}
                <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
          </div>
        </div>

      </header>
      
      {/* Featured Contribution Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">{t('home.featured_contribution.title')}</h2>
        <Card className="w-full max-w-4xl mx-auto overflow-hidden md:flex">
           <div className="md:w-1/2 h-64 md:h-auto relative">
                <Image
                    src={featuredPost.imageUrl}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                    data-ai-hint={featuredPost.imageHint}
                />
            </div>
          <div className="md:w-1/2 flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl leading-tight">
                {featuredPost.title}
              </CardTitle>
              <div className="text-sm text-muted-foreground">
                By {featuredPost.author.displayName}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground line-clamp-3">{featuredPost.content}</p>
            </CardContent>
            <div className="p-6 pt-0">
               <Button asChild>
                  <Link href={`/posts/${featuredPost.id}`}>{t('home.featured_contribution.read_more')}</Link>
               </Button>
            </div>
          </div>
        </Card>
      </section>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="all">{t('home.tabs.all')}</TabsTrigger>
          <TabsTrigger value="methods">{t('home.tabs.methods')}</TabsTrigger>
          <TabsTrigger value="knowledge">{t('home.tabs.knowledge')}</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dummyPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="methods">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachingMethods.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="knowledge">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {knowledgePosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
