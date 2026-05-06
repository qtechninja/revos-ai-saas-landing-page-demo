import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Sparkles, Zap, Users, BarChart2,
  GitBranch, Shield, Code2, ChevronRight, Star,
} from 'lucide-react';
import { api } from '../lib/api';
import { useWaitlist } from '../components/WaitlistModal';
import { Spinner } from '../components/ui/Loading';

// ── Hooks ─────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useCountUp(target, decimals, duration, started) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started || target === 0) return;
    let raf, startTs = null;
    const step = ts => {
      if (!startTs) startTs = ts;
      const p = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = eased * target;
      setCount(decimals ? parseFloat(val.toFixed(decimals)) : Math.floor(val));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, decimals, duration, started]);
  return count;
}

// ── Data ──────────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    id: 1,
    icon: Zap,
    gradient: 'icon-gradient-purple',
    title: 'AI-Powered Workflows',
    desc: 'Automate any process with intelligent agents that learn from your team\'s behavior and improve over time.',
  },
  {
    id: 2,
    icon: Users,
    gradient: 'icon-gradient-blue',
    title: 'Real-Time Collaboration',
    desc: 'Work together seamlessly with live presence, instant sync, and conflict-free editing across every timezone.',
  },
  {
    id: 3,
    icon: BarChart2,
    gradient: 'icon-gradient-cyan',
    title: 'Smart Analytics',
    desc: 'Surface insights automatically. AI-powered dashboards that answer your questions before you even ask them.',
  },
  {
    id: 4,
    icon: GitBranch,
    gradient: 'icon-gradient-pink',
    title: 'Pipeline Automation',
    desc: 'Build and deploy complex pipelines visually. Connect triggers, conditions, and actions — no code required.',
  },
  {
    id: 5,
    icon: Shield,
    gradient: 'icon-gradient-emerald',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II certified. End-to-end encryption, granular access controls, and a 99.9% uptime SLA.',
  },
  {
    id: 6,
    icon: Code2,
    gradient: 'icon-gradient-orange',
    title: 'API-First Design',
    desc: 'Connect anything. Our REST and GraphQL APIs plus 150+ native integrations plug into your existing stack.',
  },
];

const LOGOS = ['Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'GitHub', 'Slack', 'Anthropic', 'Loom', 'Intercom'];

const TESTIMONIAL = {
  quote: "RevOS cut our planning overhead by 60% in the first month. The AI workflow engine understood our processes faster than any tool we've used. It's genuinely magical.",
  name: 'Sarah Chen',
  role: 'CTO at Lightspeed',
  stars: 5,
};

// ── Sections ──────────────────────────────────────────────────────────────────

function HeroSection({ onCTA }) {
  return (
    <section className="min-h-screen bg-[#080818] relative overflow-hidden flex items-center justify-center pt-16">
      {/* Gradient mesh blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 sm:py-24 text-center">
        {/* Glassmorphism card */}
        <div className="glass rounded-3xl p-10 sm:p-14 lg:p-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/75 text-sm mb-8 hover:border-white/25 transition-colors cursor-default">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Introducing RevOS 2.0 — Now in Public Beta</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
            The AI Operating System
            <br />
            <span className="gradient-text-brand">For Modern Teams</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop juggling tools. RevOS unifies your workflows, automates the repetitive,
            and gives your entire team superpowers — powered by AI that actually works.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={onCTA}
              className="px-8 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 active:bg-gray-200 transition-colors text-base w-full sm:w-auto"
            >
              Get Early Access
            </button>
            <Link
              to="/features"
              className="px-8 py-3.5 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/8 transition-colors text-base flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              See How It Works <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Social proof mini */}
          <div className="flex items-center justify-center gap-6 text-white/50 text-sm flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-semibold">12,400+</span> teams
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-semibold">99.9%</span> uptime
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-semibold">150+</span> integrations
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const all = [...LOGOS, ...LOGOS];
  return (
    <section className="bg-white py-12 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">
          Trusted by teams at world-class companies
        </p>
      </div>
      <div className="marquee-container">
        <div className="marquee-track">
          {all.map((name, i) => (
            <span
              key={i}
              className="px-8 text-gray-300 font-bold text-xl tracking-tight hover:text-gray-400 transition-colors cursor-default select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricCounter({ label, value, suffix, decimals, started }) {
  const count = useCountUp(value, decimals, 2200, started);
  const display = decimals
    ? count.toFixed(decimals)
    : count.toLocaleString();

  return (
    <div className="text-center px-8">
      <div className="text-4xl sm:text-5xl font-bold gradient-text-dark mb-2">
        {display}<span className="text-3xl">{suffix}</span>
      </div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </div>
  );
}

function MetricsSection() {
  const [ref, inView] = useInView(0.3);
  const [metrics, setMetrics]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    api.get('/demo-metrics')
      .then(res => setMetrics(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section ref={ref} className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Numbers that speak for themselves
          </h2>
          <p className="text-gray-500 text-lg">
            Real metrics from real teams using RevOS every day.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <div className="text-center text-gray-400 py-8">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <MetricCounter label="Teams Using RevOS" value={12400} suffix="+" decimals={0} started={true} />
              <div className="hidden sm:block w-px h-12 bg-gray-200" />
              <MetricCounter label="Uptime SLA" value={99.9} suffix="%" decimals={1} started={true} />
              <div className="hidden sm:block w-px h-12 bg-gray-200" />
              <MetricCounter label="Integrations Available" value={150} suffix="+" decimals={0} started={true} />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-0 flex-wrap divide-x divide-gray-200">
            {metrics.map((m, i) => (
              <MetricCounter
                key={m.id}
                label={m.label}
                value={m.value}
                suffix={m.suffix}
                decimals={m.value % 1 !== 0 ? 1 : 0}
                started={inView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturesSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="features" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="badge-primary mb-4 inline-block">Features</span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything your team needs to{' '}
            <span className="gradient-text-dark">move faster</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            RevOS combines the best of project management, AI automation, and
            real-time collaboration into one beautifully unified platform.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                className={`feature-card ${inView ? 'animate-fade-in-up' : 'opacity-0'} anim-delay-${i * 100}`}
              >
                <div className={`w-11 h-11 rounded-xl ${f.gradient} flex items-center justify-center mb-5`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/features"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            Explore all features <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-1 mb-6">
          {Array.from({ length: TESTIMONIAL.stars }).map((_, i) => (
            <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
          ))}
        </div>
        <blockquote className="text-2xl sm:text-3xl font-medium text-gray-900 leading-snug mb-8">
          "{TESTIMONIAL.quote}"
        </blockquote>
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full icon-gradient-blue flex items-center justify-center text-white font-bold text-sm">
            {TESTIMONIAL.name[0]}
          </div>
          <div className="text-left">
            <div className="font-semibold text-gray-900 text-sm">{TESTIMONIAL.name}</div>
            <div className="text-gray-500 text-xs">{TESTIMONIAL.role}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection({ onCTA }) {
  return (
    <section className="bg-[#080818] relative overflow-hidden py-28">
      <div className="blob blob-2" style={{ opacity: 0.6 }} />
      <div className="blob blob-1" style={{ opacity: 0.4, width: 400, height: 400 }} />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to transform
          <br />
          <span className="gradient-text-brand">how your team works?</span>
        </h2>
        <p className="text-white/60 text-lg mb-10">
          Join 12,000+ teams who switched to RevOS and never looked back.
          Free to start, no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onCTA}
            className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors text-base w-full sm:w-auto"
          >
            Start for Free
          </button>
          <Link
            to="/pricing"
            className="px-8 py-4 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/8 transition-colors text-base flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            View Pricing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <p className="text-white/35 text-sm mt-6">
          14-day free trial on all plans · No credit card required
        </p>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { openModal } = useWaitlist();
  return (
    <>
      <HeroSection onCTA={openModal} />
      <LogoStrip />
      <MetricsSection />
      <FeaturesSection />
      <TestimonialSection />
      <CTASection onCTA={openModal} />
    </>
  );
}
