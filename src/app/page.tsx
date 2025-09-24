// src/app/page.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Lightbulb, BookCopy, Zap } from "lucide-react";
import PostCard from "@/components/post-card";
import { dummyPosts } from "@/lib/dummy-data";
import { useTranslation } from "@/hooks/use-translation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function Home() {
  const { t, language } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <div className="md:w-1/2 text-left">
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight text-primary mb-4 leading-tight">
              {t('home.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {language === 'ms' ? 'Platform di mana guru berkongsi inspirasi, murid berkembang bersama.' : t('home.description')}
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="https://i.pinimg.com/564x/a3/13/c5/a313c53578759508544a7f93822a0482.jpg"
              alt="Teacher and students collaborating on a laptop"
              width={500}
              height={500}
              className="rounded-2xl"
              data-ai-hint="teacher students collaboration cartoon"
            />
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder={t('home.search_placeholder_new')}
              className="w-full pl-12 py-6 text-base rounded-full shadow-lg" 
            />
          </div>
           <Button size="lg" className="w-full sm:w-auto rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base transition-transform hover:scale-105">
             🚀 {t('home.cta_button_new')}
          </Button>
        </div>
      </header>

      {/* Trending Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">🔥 Trending Now</h2>
         <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {dummyPosts.map((post) => (
              <CarouselItem key={post.id} className="md:basis-half lg:basis-1/3">
                <div className="p-1">
                  <PostCard post={post} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">{t('home.featured_contribution.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dummyPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
