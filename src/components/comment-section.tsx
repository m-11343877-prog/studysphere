import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { type Comment } from "@/lib/types";

type CommentSectionProps = {
    comments: Comment[];
};

export default function CommentSection({ comments }: CommentSectionProps) {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold font-headline">
        Discussion ({comments.length})
      </h2>
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <Avatar>
              <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
              <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                <p className="font-semibold">{comment.author.name}</p>
                <p className="text-xs text-muted-foreground">{comment.createdAt}</p>
              </div>
              <p className="text-foreground/90">{comment.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-6">
        <h3 className="text-lg font-semibold mb-2">Join the conversation</h3>
        <div className="flex gap-4">
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/currentUser/200/200" alt="Current User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <Textarea placeholder="Write a comment..." />
            <div className="flex justify-end">
              <Button>Post Comment</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
