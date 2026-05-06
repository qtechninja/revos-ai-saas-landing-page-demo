import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, Zap, ArrowRight, ChevronDown } from 'lucide-react';
import { useWaitlist } from '../components/WaitlistModal';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    desc: 'Perfect for small teams getting started with AI workflows.',
    monthlyPrice: 0,
    annualPrice: 0,
    cta: 'Start for Free',
    features: [
      '1 workspace',
      'Up to 5 team members',
      '10 active workflows',
      '5 GB storage',
      'Community support',
      'Core integrations (25+)',
    ],
    missing: [
      'Advanced AI suite',
      'Priority support',
      'SSO / SAML',
      'Custom AI models',
      'Dedicated account manager',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    desc: 'For growing teams that need the full power of RevOS.',
    monthlyPrice: 49,
    annualPrice: 39,
    popular: true,
    cta: 'Start Free Trial',
    features: [
      'Unlimited workspaces',
      'Up to 25 team members',
      'Unlimited workflows',
      '100 GB storage',
      'Priority email support',
      'All 150+ integrations',
      'Advanced AI suite',
      'Analytics & reporting',
      'API access',
    ],
    missing: [
      'SSO / SAML',
      'Custom AI models',
      'Dedicated account manager',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    desc: 'Custom solutions for large organizations with complex needs.',
    monthlyPrice: null,
    annualPrice: null,
    cta: 'Contact Sales',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      'Custom AI model fine-tuning',
      'Unlimited storage',
      '24/7 dedicated support',
      'All 150+ integrations',
      'Advanced AI suite',
      'SSO / SAML / SCIM',
      'SLA guarantee',
      'Dedicated account manager',
      'On-premise option',
      'Custom contracts & billing',
    ],
    missing: [],
  },
];

const FAQS = [
  {
    q: 'Can I change plans later?',
    a: 'Yes, you can upgrade or downgrade at any time. When upgrading, you\'ll be charged the prorated difference. When downgrading, credits roll over to your next billing cycle.',
  },
  {
    q: 'Is there a free trial for paid plans?',
    a: 'Absolutely. All paid plans come with a 14-day free trial, no credit card required. You\'ll get full access to every feature in your chosen plan during the trial period.',
  },
  {
    q: 'What happens when I reach my member limit?',
    a: 'We\'ll notify you when you\'re approaching your limit. You can upgrade anytime or remove inactive members. We never lock you out of existing work.',
  },
  {
    q: 'Do you offer discounts for non-profits or education?',
    a: 'Yes! We offer 50% off Pro plans for verified non-profits and educational institutions. Contact our sales team with proof of status to get started.',
  },
];

function PlanCard({ plan, annual, onCTA }) {
  const price = annual ? plan.annualPrice : plan.monthlyPrice;
  const isEnterprise = price === null;

  return (
    <div
      className={`rounded-2xl p-7 flex flex-col transition-all duration-200 hover:shadow-xl ${
        plan.popular
          ? 'pricing-popular shadow-lg scale-[1.02]'
          : 'bg-white border border-gray-200'
      }`}
    >
      {plan.popular && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full mb-4 self-start">
          <Zap className="w-3 h-3" /> Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{plan.desc}</p>
      </div>

      <div className="mb-7">
        {isEnterprise ? (
          <div className="text-3xl font-bold text-gray-900">Custom</div>
        ) : (
          <div className="flex items-end gap-1.5">
            <span className="text-5xl font-bold text-gray-900">
              {price === 0 ? 'Free' : `$${price}`}
            </span>
            {price > 0 && (
              <span className="text-gray-400 text-sm mb-2">/mo</span>
            )}
          </div>
        )}
        {annual && plan.monthlyPrice > 0 && (
          <p className="text-emerald-600 text-xs font-medium mt-1">
            Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year vs monthly
          </p>
        )}
      </div>

      <button
        onClick={onCTA}
        className={`w-full py-3 rounded-xl font-semibold text-sm mb-7 transition-colors ${
          plan.popular
            ? 'bg-primary-600 text-white hover:bg-primary-700'
            : isEnterprise
              ? 'bg-gray-900 text-white hover:bg-gray-800'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}
      >
        {plan.cta}
      </button>

      <div className="space-y-3 flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          What's included
        </p>
        {plan.features.map(f => (
          <div key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
            <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            {f}
          </div>
        ))}
        {plan.missing.map(f => (
          <div key={f} className="flex items-start gap-2.5 text-sm text-gray-400">
            <Minus className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" />
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
        onClick={() => setOpen(v => !v)}
      >
        <span className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <p className="text-gray-500 text-sm leading-relaxed pb-5">{a}</p>
      )}
    </div>
  );
}

export default function PricingPage() {
  const [annual, setAnnual]   = useState(true);
  const { openModal }         = useWaitlist();

  function handlePlanCTA(plan) {
    if (plan.id === 'enterprise') {
      openModal();
    } else {
      openModal();
    }
  }

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-white pt-16 pb-12 text-center border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6">
          <span className="badge-primary mb-5 inline-block">Pricing</span>
          <h1 className="text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-gray-500 mb-10">
            Start free. Scale as you grow. No hidden fees, ever.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Annual
              <span className="badge-success text-xs">Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {PLANS.map(plan => (
              <PlanCard
                key={plan.id}
                plan={plan}
                annual={annual}
                onCTA={() => handlePlanCTA(plan)}
              />
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">
            All plans include a 14-day free trial · No credit card required to start
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently asked questions
          </h2>
          <div>
            {FAQS.map(faq => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#080818] py-20 relative overflow-hidden">
        <div className="blob blob-1" style={{ opacity: 0.4 }} />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-5">
            Still have questions?
          </h2>
          <p className="text-white/60 mb-8">
            Our team is happy to walk you through the right plan for your team. No pressure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openModal}
              className="px-8 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Talk to Sales
            </button>
            <Link
              to="/features"
              className="px-8 py-3.5 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/8 transition-colors flex items-center justify-center gap-2"
            >
              Explore Features <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
