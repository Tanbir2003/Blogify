'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  Zap,
  Globe,
  Flame,
  TrendingUp,
  Users,
  Shield,
  ArrowRight,
  Star,
  Play,
  BookOpen,
  Sparkles,
  ChevronDown,
} from 'lucide-react';

// Dynamically import Three.js background (client-only)
const ThreeBackground = dynamic(() => import('@/components/ThreeBackground'), {
  ssr: false,
});

// Animated counter
function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 2000;
          const step = end / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// Feature card with glassmorphism
function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  delay,
}: {
  icon: typeof Zap;
  title: string;
  description: string;
  color: string;
  delay: string;
}) {
  return (
    <div
      className="blogify-card group"
      style={{ animationDelay: delay }}
    >
      <div
        className="blogify-card-icon"
        style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)`, border: `1px solid ${color}33` }}
      >
        <Icon style={{ color }} className="w-7 h-7" />
      </div>
      <h3 className="blogify-card-title">{title}</h3>
      <p className="blogify-card-desc">{description}</p>
      <div className="blogify-card-arrow">
        <ArrowRight style={{ color }} className="w-4 h-4" />
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Writing',
      description: 'Generate drafts, improve content, optimize SEO, get headline ideas — all powered by GPT-4.',
      color: '#a78bfa',
      delay: '0ms',
    },
    {
      icon: Globe,
      title: 'Live Streaming',
      description: 'Broadcast to your audience with WebRTC, real-time chat, and viewer analytics.',
      color: '#06b6d4',
      delay: '100ms',
    },
    {
      icon: TrendingUp,
      title: 'Creator Analytics',
      description: 'Track views, likes, engagement rate, and follower growth with beautiful charts.',
      color: '#34d399',
      delay: '200ms',
    },
    {
      icon: Users,
      title: 'Vibrant Community',
      description: 'Follow creators, leave nested comments, and discover trending content.',
      color: '#f472b6',
      delay: '300ms',
    },
    {
      icon: Shield,
      title: 'AI Moderation',
      description: 'Automatic content moderation powered by AI keeps the platform safe.',
      color: '#fb923c',
      delay: '400ms',
    },
    {
      icon: BookOpen,
      title: 'Rich Editor',
      description: 'Write with Markdown, embed media, and publish instantly to your audience.',
      color: '#818cf8',
      delay: '500ms',
    },
  ];

  return (
    <div className="blogify-root">
      {/* Three.js Background */}
      <ThreeBackground />

      {/* Background gradient overlay */}
      <div className="blogify-overlay" />

      {/* Navbar */}
      <nav className={`blogify-nav ${scrolled ? 'blogify-nav-scrolled' : ''}`}>
        <div className="blogify-nav-inner">
          <Link href="/" className="blogify-logo">
            <div className="blogify-logo-icon">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <span>Blogify</span>
          </Link>
          <div className="blogify-nav-links">
            <Link href="/login" className="blogify-nav-link">Sign In</Link>
            <Link href="/register" className="blogify-cta-btn">
              Get Started <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="blogify-hero">
        <div className="blogify-badge">
          <Star className="w-3.5 h-3.5" />
          <span>AI-Powered Content Platform</span>
        </div>

        <h1 className="blogify-hero-title">
          Create. Stream.{' '}
          <span className="blogify-gradient-text">Inspire.</span>
        </h1>

        <p className="blogify-hero-subtitle">
          The next-generation platform for creators. Write better blogs with AI,
          live stream to your community, and grow your audience with powerful analytics.
        </p>

        <div className="blogify-hero-actions">
          <Link href="/register" className="blogify-primary-btn">
            <Sparkles className="w-5 h-5" />
            Start for Free
          </Link>
          <Link href="/login" className="blogify-ghost-btn">
            <Play className="w-4 h-4" />
            Watch Demo
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="blogify-scroll-indicator">
          <div className="blogify-scroll-dot" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="blogify-stats-section">
        <div className="blogify-stats-grid">
          {[
            { value: 50000, suffix: '+', label: 'Active Creators' },
            { value: 2, suffix: 'M+', label: 'Articles Published' },
            { value: 98, suffix: '%', label: 'Uptime Guaranteed' },
            { value: 150, suffix: '+', label: 'Countries Reached' },
          ].map((stat) => (
            <div key={stat.label} className="blogify-stat">
              <div className="blogify-stat-value">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="blogify-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="blogify-features-section">
        <div className="blogify-section-header">
          <p className="blogify-section-eyebrow">Everything You Need</p>
          <h2 className="blogify-section-title">
            Built for the modern{' '}
            <span className="blogify-gradient-text">creator</span>
          </h2>
          <p className="blogify-section-subtitle">
            From AI-assisted writing to live streaming and analytics — Blogify has every tool
            you need to build and grow your audience.
          </p>
        </div>
        <div className="blogify-features-grid">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="blogify-features-section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
        <div className="blogify-section-header">
          <p className="blogify-section-eyebrow">Simple Process</p>
          <h2 className="blogify-section-title">
            How <span className="blogify-gradient-text">Blogify</span> Works
          </h2>
          <p className="blogify-section-subtitle">
            Get your ideas out into the world in three simple steps.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-purple-500/0" />
          
          {[
            { step: '01', title: 'Create an Account', desc: 'Sign up in seconds and set up your creator profile.', color: '#06b6d4' },
            { step: '02', title: 'Write or Go Live', desc: 'Use our AI editor to craft stories, or start a WebRTC live stream.', color: '#818cf8' },
            { step: '03', title: 'Grow Audience', desc: 'Publish your content and track engagement with real-time analytics.', color: '#c084fc' }
          ].map((item, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full blogify-glass flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/10 border border-white/10 transition-transform hover:scale-110 duration-300" style={{ boxShadow: `0 0 40px ${item.color}22` }}>
                <span className="text-3xl font-black" style={{ color: item.color }}>{item.step}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="blogify-features-section">
        <div className="blogify-section-header">
          <p className="blogify-section-eyebrow">Wall of Love</p>
          <h2 className="blogify-section-title">
            Loved by <span className="blogify-gradient-text">creators</span>
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { quote: "The AI writing assistant completely changed my workflow. I publish twice as fast now.", name: "Sarah J.", role: "Tech Blogger", color: "from-emerald-500 to-teal-500" },
            { quote: "Streaming natively on the same platform as my articles helps me convert readers to viewers.", name: "Mark D.", role: "Live Coder", color: "from-cyan-500 to-blue-500" },
            { quote: "The analytics dashboard is beautiful. It gives me exactly what I need to see what's working.", name: "Elena V.", role: "Content Creator", color: "from-purple-500 to-pink-500" }
          ].map((t, idx) => (
            <div key={idx} className="blogify-glass p-8 rounded-3xl hover:bg-white/5 transition-all hover:-translate-y-2 duration-300">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />)}
              </div>
              <p className="text-lg text-slate-300 italic mb-8">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-xl`}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-slate-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="blogify-features-section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
        <div className="blogify-section-header">
          <h2 className="blogify-section-title">
            Frequently Asked <span className="blogify-gradient-text">Questions</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          {[
            { q: "Is Blogify completely free to use?", a: "Yes, you can start writing and streaming for free. We offer premium plans for advanced AI generation limits and custom domain support." },
            { q: "How does the AI writing assistant work?", a: "Our AI is powered by GPT-4 and can help you generate outlines, rewrite paragraphs, check grammar, or optimize your SEO meta tags right inside the editor." },
            { q: "Can I stream to other platforms simultaneously?", a: "Currently, Blogify supports native WebRTC streaming to your Blogify audience. RTMP restreaming is on our roadmap for later this year." },
            { q: "Do I own my content?", a: "Absolutely. You retain 100% ownership of everything you publish or stream on Blogify." }
          ].map((faq, idx) => (
            <div key={idx} className="blogify-glass p-6 rounded-2xl group hover:bg-white/5 transition-all">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center justify-between">
                {faq.q}
                <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="blogify-cta-section">
        <div className="blogify-cta-glow" />
        <div className="blogify-cta-content">
          <h2 className="blogify-cta-title">
            Ready to start your story?
          </h2>
          <p className="blogify-cta-subtitle">
            Join thousands of creators already building their audience on Blogify.
            It&apos;s free to get started.
          </p>
          <div className="blogify-cta-actions">
            <Link href="/register" className="blogify-primary-btn blogify-primary-btn-lg">
              <Sparkles className="w-5 h-5" />
              Create Your Account
            </Link>
            <Link href="/login" className="blogify-ghost-btn">
              Sign in instead
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="blogify-footer">
        <div className="blogify-footer-inner">
          <div className="blogify-logo">
            <div className="blogify-logo-icon">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <span>Blogify</span>
          </div>
          <p className="blogify-footer-copy">
            © 2024 Blogify. Built with passion for creators everywhere.
          </p>
        </div>
      </footer>
    </div>
  );
}
