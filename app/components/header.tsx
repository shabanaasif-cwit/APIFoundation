'use client';

import { useState } from 'react';
import Link from 'next/link';
import { UserKey } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-4 shrink-0">
          <Link href="/" className="text-xl font-bold tracking-tight text-blue-600">
            API Foundation
          </Link>
        </div>

        {/* Desktop Navigation - Hidden on mobile */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
          <Link href="project" className="text-black transition-colors hover:text-blue-600">
            Projects
          </Link>
          <Link href="/task" className="text-black transition-colors hover:text-blue-600">
            Tasks
          </Link>
          <Link href="/login" className="text-black transition-colors hover:text-blue-600" >
            Users
          </Link>
        </nav>

        {/* Desktop Action Area - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/project">
            <button className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-all cursor-pointer">
              New Project
            </button>
          </Link>

          <Link 
            href="/login" 
            aria-label="Login to your account" // Add this line to solve the error
            className="rounded-md border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-all"
          >
            <UserKey />
          </Link>
          {/*<Link href="/signup" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-all">
            Signup
          </Link>*/}
        </div>

        {/* Mobile Menu Button - Visible only on mobile */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
        >
          {isMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white p-4 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-4 text-sm font-bold">
            <Link href="/dashboard/projects" onClick={() => setIsMenuOpen(false)}>Projects</Link>
            <Link href="/task" onClick={() => setIsMenuOpen(false)}>Tasks</Link>
            <Link href="/dashboard/users" onClick={() => setIsMenuOpen(false)}>Users</Link>
          </nav>
          <hr />
          <div className="flex flex-col gap-3">
            <button className="w-full rounded-md bg-slate-900 py-2 text-sm font-medium text-white">New Project</button>
            <Link href="/login" className="block text-center rounded-md border border-blue-600 py-2 text-sm font-medium text-blue-600">Login</Link>
            <Link href="/signup" className="block text-center rounded-md bg-blue-600 py-2 text-sm font-medium text-white">Signup</Link>
          </div>
        </div>
      )}
    </header>
  );
}


