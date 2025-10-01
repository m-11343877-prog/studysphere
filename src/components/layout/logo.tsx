import { BookHeart } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary/10 p-2 rounded-lg">
         <BookHeart className="text-primary" />
      </div>
      <span className="text-xl font-bold font-headline text-primary">
        StudySphere
      </span>
    </div>
  );
}
