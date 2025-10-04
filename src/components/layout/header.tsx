// components/layout/header.tsx
'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <div className="sticky top-0 z-40 w-full border-b bg-card/80 px-4 backdrop-blur-sm h-[60px] flex items-center shadow-sm">
      <div className="container mx-auto flex h-full items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <div className="h-7 w-7 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="text-xl font-bold">StudySphere</span>
        </Link>
        
        <nav className="flex items-center space-x-6">
          <Link href="/collective-wisdom" className="text-sm font-medium hover:text-primary">
            Collective Wisdom
          </Link>
          <Link href="/community" className="text-sm font-medium hover:text-primary">
            Community
          </Link>
          <Link href="/discussions" className="text-sm font-medium hover:text-primary">
            Discussions
          </Link>
          <Link href="/leaderboard" className="text-sm font-medium hover:text-primary">
            Leaderboard
          </Link>
        </nav>

        <div className="ml-auto flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <span>🌙</span>
          </button>
          <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=12" 
              alt="User" 
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm">Your Profile</span>
          </div>
        </div>
      </div>
    </div>
  )
}
