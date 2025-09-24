import { BookHeart } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <div className="bg-accent rounded-lg p-2">
        <BookHeart className="h-5 w-5 text-accent-foreground" />
      </div>
      <span className="text-xl font-bold font-headline text-primary">
        EduNation Connect
      </span>
    </Link>
  );
}
