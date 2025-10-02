import { GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <GraduationCap className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline gradient-text">
        EduNation Connect
      </span>
    </div>
  );
}
