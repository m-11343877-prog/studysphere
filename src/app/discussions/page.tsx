import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Filter, PlusCircle, Search } from "lucide-react";
import { dummyDiscussions } from "@/lib/dummy-data";
import DiscussionCard from "@/components/discussion-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DiscussionsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
          Community Discussions
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Connect with peers, ask questions, and share your thoughts on various topics.
        </p>
      </header>

      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search discussions..." className="pl-10" />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Select>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="spm-prep">SPM Prep</SelectItem>
              <SelectItem value="resource-sharing">Resource Sharing</SelectItem>
              <SelectItem value="activities-events">Activities & Events</SelectItem>
              <SelectItem value="general">General</SelectItem>
            </SelectContent>
          </Select>
          <Button asChild className="w-full md:w-auto">
            <Link href="/discussions/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Discussion
            </Link>
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {dummyDiscussions.map((discussion) => (
          <DiscussionCard key={discussion.id} discussion={discussion} />
        ))}
      </div>
       {dummyDiscussions.length === 0 && (
          <div className="text-center py-16 border-dashed border-2 rounded-lg">
            <h2 className="text-xl font-semibold">No discussions yet</h2>
            <p className="text-muted-foreground mt-2">Be the first to start a conversation!</p>
          </div>
        )}
    </div>
  );
}
