"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    desc: "Everything you need to get started with a professional signature.",
    cta: "Get started free",
    href: "https://app.syncsignature.com/register",
    highlight: false,
    features: [
      "75+ professional templates",
      "Drag-and-drop editor",
      "AI headshot maker",
      "HTML export",
      "Unlimited edits",
      "SyncSignature branding",
    ],
  },
  {
    name: "Solo",
    price: { monthly: 7, annual: 5 },
    desc: "The full experience for professionals who want to make an impact.",
    cta: "Start free trial",
    href: "https://app.syncsignature.com/register?plan=solo",
    highlight: false,
    features: [
      "Everything in Free",
      "Remove SyncSignature branding",
      "Promotional banners & CTAs",
      "Click analytics",
      "Signature cloning",
      "Priority support",
    ],
  },
  {
    name: "Professional",
    price: { monthly: 14, annual: 10 },
    desc: "Multiple signatures and advanced features for growing professionals.",
    cta: "Start free trial",
    href: "https://app.syncsignature.com/register?plan=professional",
    highlight: true,
    badge: "Most popular",
    features: [
      "Everything in Solo",
      "Up to 10 signatures",
      "Signature variations",
      "Advanced analytics",
      "Custom branding",
      "Early access to new features",
    ],
  },
  {
    name: "Business",
    price: { monthly: 4, annual: 2.5 },
    priceSuffix: "/user/mo",
    desc: "Company-wide deployment with centralised control and automation.",
    cta: "Start free trial",
    href: "https://app.syncsignature.com/register?plan=business",
    highlight: false,
    features: [
      "Everything in Professional",
      "Unlimited team members",
      "Auto-deployment to all users",
      "Google & Microsoft directory sync",
      "Department-level rules",
      "Team dashboard",
      "Role-based access controls",
      "SSO (SAML)",
    ],
  },
  {
    name: "Agency",
    price: null,
    desc: "Manage client accounts at scale with multi-workspace and white-label options.",
    cta: "Talk to sales",
    href: "mailto:sales@syncsignature.com",
    highlight: false,
    features: [
      "Everything in Business",
      "Multi-workspace management",
      "White-label options",
      "Client access controls",
      "Dedicated account manager",
      "Custom contracts & SLAs",
    ],
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      ref={ref}
      className="py-24 bg-zinc-50/50"
      aria-label="Pricing plans"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight"
          >
            Simple, transparent<br />
            <span className="gradient-text">pricing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-zinc-500"
          >
            Start free. Scale as you grow. No hidden fees.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 inline-flex items-center gap-3 bg-white border border-zinc-200 rounded-xl p-1 shadow-sm"
          >
            <button
              onClick={() => setAnnual(false)}
              className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                !annual ? "bg-violet-600 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                annual ? "bg-violet-600 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              }`}
            >
              Annual
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${annual ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-600"}`}>
                Save 30%
              </span>
            </button>
          </motion.div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.09 }}
              className={`relative card-hover rounded-2xl border p-6 flex flex-col ${
                plan.highlight
                  ? "bg-violet-600 border-violet-500 shadow-xl shadow-violet-200"
                  : "bg-white border-zinc-100"
              }`}
            >
              {plan.highlight && plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm whitespace-nowrap">
                  <Sparkles size={10} />
                  {plan.badge}
                </div>
              )}

              {/* Plan name */}
              <div className={`text-xs font-bold uppercase tracking-widest mb-3 ${plan.highlight ? "text-violet-200" : "text-zinc-400"}`}>
                {plan.name}
              </div>

              {/* Price */}
              <div className="mb-4">
                {plan.price === null ? (
                  <div className={`text-2xl font-extrabold ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                    Custom
                  </div>
                ) : plan.price.monthly === 0 ? (
                  <div className={`text-3xl font-extrabold ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                    Free
                  </div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className={`text-3xl font-extrabold ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                      ${annual ? plan.price.annual : plan.price.monthly}
                    </span>
                    <span className={`text-xs ${plan.highlight ? "text-violet-200" : "text-zinc-400"}`}>
                      {plan.priceSuffix ?? "/mo"}
                    </span>
                  </div>
                )}
                {plan.price !== null && plan.price.monthly > 0 && annual && (
                  <div className={`text-[11px] mt-1 ${plan.highlight ? "text-violet-200" : "text-zinc-400"}`}>
                    Billed annually
                  </div>
                )}
              </div>

              <p className={`text-xs leading-relaxed mb-6 ${plan.highlight ? "text-violet-100" : "text-zinc-500"}`}>
                {plan.desc}
              </p>

              {/* CTA */}
              <a
                href={plan.href}
                className={`block text-center text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 mb-6 ${
                  plan.highlight
                    ? "bg-white text-violet-700 hover:bg-violet-50"
                    : "bg-violet-600 text-white hover:bg-violet-700 shadow-sm hover:shadow-violet-200"
                }`}
              >
                {plan.cta}
              </a>

              {/* Features */}
              <ul className="space-y-2.5 mt-auto">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check
                      size={14}
                      className={`mt-0.5 shrink-0 ${plan.highlight ? "text-violet-200" : "text-violet-500"}`}
                    />
                    <span className={`text-xs ${plan.highlight ? "text-violet-100" : "text-zinc-600"}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center text-sm text-zinc-400 mt-8"
        >
          All paid plans include a 14-day free trial. No credit card required to start.
        </motion.p>
      </div>
    </section>
  );
}
