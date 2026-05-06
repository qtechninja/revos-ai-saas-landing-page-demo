import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap, Users, BarChart2, GitBranch, Shield, Code2,
  ArrowRight, CheckCircle, Layers, RefreshCw, Globe,
} from 'lucide-react';
import { useWaitlist } from '../components/WaitlistModal';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

const FEATURES = [
  {
    icon: Zap,
    gradient: 'icon-gradient-purple',
    title: 'AI-Powered Workflows',
    desc: 'Build intelligent automations that adapt to your team\'s patterns. RevOS AI observes how work gets done, identifies bottlenecks, and suggests — then executes — optimizations automatically.',
    bullets: [
      'Natural language workflow builder',
      'Smart trigger conditions',
      'Cross-app action chains',
      'Adaptive learning from outcomes',
    ],
  },
  {
    icon: Users,
    gradient: 'icon-gradient-blue',
    title: 'Real-Time Collaboration',
    desc: 'Work together like you\'re in the same room, regardless of timezone. Live cursors, presence indicators, and conflict-free editing mean your team always has a single source of truth.',
    bullets: [
      'Live cursors and presence',
      'Conflict-free CRDT sync',
      'Threaded comments & reactions',
      'Guest collaboration links',
    ],
  },
  {
    icon: BarChart2,
    gradient: 'icon-gradient-cyan',
    title: 'Smart Analytics',
    desc: 'Stop building dashboards. RevOS surfaces the metrics that matter, answers ad-hoc questions in plain English, and proactively alerts you when trends change — before they become problems.',
    bullets: [
      'Natural language data queries',
      'Automated insight reports',
      'Anomaly detection & alerts',
      'Custom KPI dashboards',
    ],
  },
  {
    icon: GitBranch,
    gradient: 'icon-gradient-pink',
    title: 'Pipeline Automation',
    desc: 'Design end-to-end automation pipelines with a visual drag-and-drop canvas. From simple task assignments to multi-step approval flows — build anything without writing code.',
    bullets: [
      'Visual pipeline canvas',
      'Conditional branching logic',
      'Human-in-the-loop approvals',
      'Error handling & retries',
    ],
  },
  {
    icon: Shield,
    gradient: 'icon-gradient-emerald',
    title: 'Enterprise Security',
    desc: 'Security is not an afterthought at RevOS. Every byte is encrypted in transit and at rest, with fine-grained access controls that scale from a 5-person startup to a 50,000-person enterprise.',
    bullets: [
      'SOC 2 Type II certified',
      'End-to-end encryption (AES-256)',
      'SSO / SAML 2.0 / SCIM',
      'Audit logs and data residency',
    ],
  },
  {
    icon: Code2,
    gradient: 'icon-gradient-orange',
    title: 'API-First Design',
    desc: 'RevOS is built to live inside your existing stack. Our REST and GraphQL APIs are fully documented, rate-limit generous, and backed by 150+ pre-built native integrations.',
    bullets: [
      'REST & GraphQL APIs',
      '150+ native integrations',
      'Webhook support',
      'Postman & SDK libraries',
    ],
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Globe,
    title: 'Connect your tools',
    desc: 'Link RevOS to your existing stack in minutes. 150+ integrations mean no workflow goes left behind.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Configure AI workflows',
    desc: 'Use natural language or our visual builder to describe how work should flow. RevOS does the rest.',
  },
  {
    step: '03',
    icon: RefreshCw,
    title: 'Watch productivity soar',
    desc: 'Repetitive work disappears. Your team focuses on what matters. RevOS learns and improves every week.',
  },
];

function FeatureCard({ feature, index }) {
  const [ref, inView] = useInView(0.1);
  const Icon = feature.icon;
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 border-b border-gray-100 last:border-0 ${
        inView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className={isEven ? 'order-1' : 'order-1 lg:order-2'}>
        <div className={`w-14 h-14 rounded-2xl ${feature.gradient} flex items-center justify-center mb-6`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
        <p className="text-gray-500 leading-relaxed mb-6">{feature.desc}</p>
        <ul className="space-y-2.5">
          {feature.bullets.map((b, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* Visual accent panel */}
      <div className={`${isEven ? 'order-2' : 'order-2 lg:order-1'} hidden lg:block`}>
        <div className="rounded-2xl bg-gray-50 border border-gray-100 p-8 h-56 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, var(--color-brand-purple) 0%, transparent 60%)',
          }} />
          <div className={`w-24 h-24 rounded-3xl ${feature.gradient} flex items-center justify-center shadow-xl`}>
            <Icon className="w-12 h-12 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  const { openModal } = useWaitlist();

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="badge-primary mb-5 inline-block">Platform Features</span>
          <h1 className="text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Built for scale,{' '}
            <span className="gradient-text-dark">designed for humans</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Every feature in RevOS was built with one question in mind:
            does this make teams faster without adding friction?
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How RevOS works</h2>
            <p className="text-gray-500">From setup to superpowers in three simple steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="text-center">
                <div className="text-5xl font-black text-gray-100 mb-4 leading-none">{step}</div>
                <div className="w-12 h-12 rounded-xl icon-gradient-blue flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature deep-dives */}
      <section className="bg-white py-8">
        <div className="max-w-6xl mx-auto px-6">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#080818] py-24 relative overflow-hidden">
        <div className="blob blob-2" style={{ opacity: 0.5 }} />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-5">
            See it all in action
          </h2>
          <p className="text-white/60 mb-8 text-lg">
            Join the waitlist and get priority access when RevOS 2.0 launches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openModal}
              className="px-8 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Get Early Access
            </button>
            <Link
              to="/pricing"
              className="px-8 py-3.5 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/8 transition-colors flex items-center justify-center gap-2"
            >
              View Pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
