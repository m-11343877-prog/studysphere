import ContentModerationForm from "@/components/content-moderation-form";

export default function SharePage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
          Share Your Insight
        </h1>
        <p className="text-lg text-muted-foreground">
          Contribute a new teaching method or piece of knowledge to the community.
          Our AI assistant will help review your content for clarity and safety.
        </p>
      </div>
      <ContentModerationForm />
    </div>
  );
}
