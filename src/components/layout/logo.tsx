import { GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <GraduationCap className="h-8 w-8 text-primary" style={{filter: "drop-shadow(0 0 10px hsl(var(--primary) / 0.8))"}} />
      <span className="text-2xl font-bold font-headline gradient-text" style={{textShadow: "0 0 25px hsl(var(--primary) / 0.5)"}}>
        StudySphere
      </span>
    </div>
  );
}
