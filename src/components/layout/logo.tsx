import { Play } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <div className="bg-accent rounded-md p-1.5">
        <Play className="h-5 w-5 text-accent-foreground" fill="currentColor" />
      </div>
      <span className="text-xl font-bold font-headline text-primary">
        EduNation Connect
      </span>
    </Link>
  );
}
