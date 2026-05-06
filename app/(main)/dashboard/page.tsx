'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';
import { Eye, Users, Heart, MessageCircle, Plus, Edit2, Trash2, AlertCircle, TrendingUp, Sparkles, Radio, Activity } from 'lucide-react';

const API_URL = '/api';

interface Analytics {
  totalBlogViews: number;
  totalBlogLikes: number;
  totalFollowers: number;
  totalComments: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user, loading: authLoading } = useAuth();

  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [recentStreams, setRecentStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    if (!authLoading && user?.id) {
      fetchDashboardData();
    }
  }, [user?.id, isAuthenticated, authLoading]);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`${API_URL}/analytics/creator/${user?.id}/dashboard`);
      const data = await response.json();
      setAnalytics(data.analytics);
      setRecentBlogs(data.recentBlogs || []);
      setRecentStreams(data.recentStreams || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-400">Loading dashboard...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Mock data for charts
  const chartData = [
    { date: 'Mon', views: 400, likes: 240, comments: 45, shares: 20 },
    { date: 'Tue', views: 300, likes: 220, comments: 30, shares: 15 },
    { date: 'Wed', views: 200, likes: 229, comments: 25, shares: 18 },
    { date: 'Thu', views: 270, likes: 200, comments: 40, shares: 25 },
    { date: 'Fri', views: 320, likes: 250, comments: 50, shares: 35 },
    { date: 'Sat', views: 380, likes: 290, comments: 60, shares: 45 },
    { date: 'Sun', views: 450, likes: 320, comments: 80, shares: 60 },
  ];

  const trafficSources = [
    { name: 'Organic Search', value: 400, color: '#34d399' },
    { name: 'Direct', value: 300, color: '#06b6d4' },
    { name: 'Social Media', value: 300, color: '#a78bfa' },
    { name: 'Referral', value: 200, color: '#f43f5e' },
  ];

  return (
    <div className="min-h-screen bg-slate-900">
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-black text-white mb-3 tracking-tight">Creator <span className="blogify-gradient-text">Dashboard</span></h1>
        <p className="text-slate-500 text-lg">Harness the power of data to grow your storytelling empire.</p>
      </div>

      {error && (
        <div className="mb-8 p-6 bg-red-500/5 border border-red-500/20 rounded-3xl flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
          <p className="text-red-200/70 font-medium">{error}</p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Views', value: analytics?.totalBlogViews, icon: Eye, color: '#34d399' },
          { label: 'Total Likes', value: analytics?.totalBlogLikes, icon: Heart, color: '#f43f5e' },
          { label: 'Followers', value: analytics?.totalFollowers, icon: Users, color: '#06b6d4' },
          { label: 'Comments', value: analytics?.totalComments, icon: MessageCircle, color: '#a78bfa' },
        ].map(stat => (
          <div key={stat.label} className="blogify-glass p-8 group hover:bg-white/5 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</span>
              <stat.icon style={{ color: stat.color }} className="w-6 h-6 opacity-80 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-4xl font-black text-white tracking-tight">
              {typeof stat.value === 'number' ? stat.value.toLocaleString() : 0}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Main Growth Chart */}
        <div className="blogify-glass p-8 lg:col-span-2">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            Growth Performance
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}
                labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                itemStyle={{ fontWeight: 'bold' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Area type="monotone" dataKey="views" name="Total Views" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" animationDuration={2000} />
              <Area type="monotone" dataKey="likes" name="Total Likes" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorLikes)" animationDuration={2000} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Engagement Bar Chart */}
        <div className="blogify-glass p-8">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            Engagement Analytics
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                itemStyle={{ color: '#fff', fontWeight: 'bold' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="comments" name="Comments" stackId="a" fill="#06b6d4" radius={[0, 0, 0, 0]} animationDuration={2000} />
              <Bar dataKey="shares" name="Shares" stackId="a" fill="#a78bfa" radius={[6, 6, 0, 0]} animationDuration={2000} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources Pie Chart */}
        <div className="blogify-glass p-8">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <Activity className="w-5 h-5 text-purple-400" />
            Traffic Sources
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={trafficSources}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                animationDuration={2000}
              >
                {trafficSources.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: '#fff', fontWeight: 'bold' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Content Management */}
      <Tabs defaultValue="blogs" className="space-y-8">
        <TabsList className="bg-white/5 border border-white/10 rounded-full p-1 h-auto inline-flex gap-1 backdrop-blur-md">
          <TabsTrigger value="blogs" className="rounded-full px-8 py-3 data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400 transition-all font-bold text-sm">
            Stories ({recentBlogs.length})
          </TabsTrigger>
          <TabsTrigger value="streams" className="rounded-full px-8 py-3 data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400 transition-all font-bold text-sm">
            Live Lab ({recentStreams.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="blogs" className="space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">Your published stories</h3>
            <Link href="/create">
              <Button className="gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white border-0 shadow-lg shadow-emerald-500/20 rounded-full px-6 h-12 font-bold transition-all hover:scale-105">
                <Plus className="w-5 h-5" />
                Publish New
              </Button>
            </Link>
          </div>

          <div className="grid gap-4">
            {recentBlogs.length === 0 ? (
              <div className="blogify-glass p-16 text-center">
                <p className="text-slate-500 mb-6 text-lg italic">The page is waiting for your first masterpiece...</p>
                <Link href="/create">
                  <Button className="bg-white text-slate-900 hover:bg-slate-200 rounded-full px-10 py-6 h-auto font-black shadow-xl">
                    Begin Your Story
                  </Button>
                </Link>
              </div>
            ) : (
              recentBlogs.map((blog: any) => (
                <div key={blog.id} className="blogify-glass p-6 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-white/5 transition-all group">
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{blog.title}</h4>
                    <div className="flex flex-wrap gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
                      <span className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-emerald-500" /> {blog.views.toLocaleString()} VIEWS
                      </span>
                      <span className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-red-500" /> {blog._count.likes.toLocaleString()} LIKES
                      </span>
                      <span className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-cyan-500" /> {blog._count.comments.toLocaleString()} FEEDBACKS
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/5 rounded-full w-12 h-12">
                      <Edit2 className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-400/50 hover:text-red-400 hover:bg-red-500/10 rounded-full w-12 h-12">
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="streams" className="space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">Stream archives</h3>
            <Link href="/create-stream">
              <Button className="gap-2 bg-gradient-to-r from-red-500 to-pink-500 hover:opacity-90 text-white border-0 shadow-lg shadow-red-500/20 rounded-full px-6 h-12 font-bold transition-all hover:scale-105">
                <Radio className="w-5 h-5" />
                Go Live
              </Button>
            </Link>
          </div>

          <div className="grid gap-4">
            {recentStreams.length === 0 ? (
              <div className="blogify-glass p-16 text-center">
                <p className="text-slate-500 mb-6 text-lg italic">Your stage is ready, but the lights are off.</p>
                <Link href="/create-stream">
                  <Button className="bg-red-500 text-white hover:bg-red-600 rounded-full px-10 py-6 h-auto font-black shadow-xl">
                    Start Broadcasting
                  </Button>
                </Link>
              </div>
            ) : (
              recentStreams.map((stream: any) => (
                <div key={stream.id} className="blogify-glass p-6 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-white/5 transition-all group">
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">{stream.title}</h4>
                    <div className="flex flex-wrap gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
                      <span className="flex items-center gap-2">
                        {stream.status === 'live' ? (
                          <>
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                            <span className="text-red-500">LIVE NOW</span>
                          </>
                        ) : (
                          <span className="text-slate-600">{stream.status.toUpperCase()}</span>
                        )}
                      </span>
                      <span className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-cyan-500" /> {stream.status === 'live' ? `${stream.viewerCount} WATCHING` : `${stream.viewerCount} TOTAL VIEWS`}
                      </span>
                    </div>
                  </div>
                  <Link href={`/stream/${stream.id}`}>
                    <Button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full px-8 h-12 font-bold">
                      Review Archive
                    </Button>
                  </Link>
                </div>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>

    </div>
  );
}
