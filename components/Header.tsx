'use client';

import Link from 'next/link';
import { useAuth } from '@/app/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Radio, Flame, Plus, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-bold text-2xl group transition-all">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
            <Flame className="text-white w-6 h-6" />
          </div>
          <span className="text-white tracking-tight hidden sm:block">
            Blog<span className="text-cyan-400">ify</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1 backdrop-blur-md">
          <Link href="/" className="px-5 py-2 text-slate-400 hover:text-white rounded-full text-sm font-medium transition-all hover:bg-white/5">Home</Link>
          <Link href="/blog" className="px-5 py-2 text-slate-400 hover:text-white rounded-full text-sm font-medium transition-all hover:bg-white/5">Exlpore</Link>
          <Link href="/streams" className="px-5 py-2 text-slate-400 hover:text-white rounded-full text-sm font-medium transition-all hover:bg-white/5 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Live
          </Link>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link href="/create-stream" className="hidden md:block">
                <Button size="sm" className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-full px-5 h-10 text-xs font-bold gap-2 transition-all">
                  <Radio className="w-4 h-4" /> GO LIVE
                </Button>
              </Link>
              
              <Link href="/create">
                <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white border-0 shadow-lg shadow-emerald-500/20 rounded-full px-5 h-10 text-xs font-bold gap-2">
                  <Plus className="w-4 h-4" /> WRITE
                </Button>
              </Link>

              <div className="h-6 w-px bg-white/10 mx-1 hidden sm:block" />

              <div className="flex items-center gap-2">
                <Link href="/dashboard" className="hidden sm:block">
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/5 rounded-full w-10 h-10">
                    <LayoutDashboard className="w-5 h-5" />
                  </Button>
                </Link>

                <div className="relative group">
                  <Link href={`/profile/${user?.username}`}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:border-cyan-500/50 transition-all overflow-hidden ring-2 ring-transparent hover:ring-cyan-500/20">
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                      ) : (
                        (user?.username || 'U')[0].toUpperCase()
                      )}
                    </div>
                  </Link>
                  
                  {/* Tooltip-style info */}
                  <div className="absolute top-full right-0 mt-3 p-4 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all w-48 z-50">
                    <p className="text-white font-bold text-sm mb-1">{user?.username}</p>
                    <p className="text-slate-500 text-xs mb-3 italic">Creator</p>
                    <div className="h-px bg-white/5 mb-3" />
                    <button onClick={logout} className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-medium w-full text-left transition-colors">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-slate-400 hover:text-white text-sm font-medium px-4">Login</Link>
              <Link href="/register">
                <Button className="bg-white text-slate-900 hover:bg-slate-200 rounded-full px-6 h-10 text-sm font-bold border-0 transition-all">
                  Join Free
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
