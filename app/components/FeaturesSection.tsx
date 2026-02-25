"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Layers,
  SlidersHorizontal,
  Globe,
  Megaphone,
  Users2,
  ShieldCheck,
} from "lucide-react";

const tabs = [
  {
    id: "design",
    icon: <Layers size={17} />,
    label: "Signature design",
    headline: "Professional signatures, without the HTML headaches",
    body: "Choose from 75+ professionally crafted templates or build your own with our drag-and-drop editor. Add logos, headshots, social icons, promotional banners, and custom colours — all styled automatically to match your brand.",
    visual: {
      title: "Template Gallery",
      items: [
        { name: "Modern Pro", tag: "Popular", active: true },
        { name: "Executive Clean", tag: "New" },
        { name: "Bold Impact", tag: "" },
        { name: "Minimal Edge", tag: "" },
        { name: "Corporate Trust", tag: "" },
        { name: "Creative Studio", tag: "New" },
      ],
    },
  },
  {
    id: "control",
    icon: <SlidersHorizontal size={17} />,
    label: "Team control",
    headline: "One dashboard. Every signature. Total control.",
    body: "Create rules that automatically assign the right signature to the right person. Department managers can update their team's signatures without needing IT. Role changes sync automatically — nobody gets left with an outdated title.",
    visual: {
      title: "Signature Rules",
      items: [
        { name: "Sales Team → Banner: Q1 Campaign", tag: "Active", active: true },
        { name: "C-Suite → Executive template", tag: "Active" },
        { name: "Support → Ticket link appended", tag: "Active" },
        { name: "New joiners → Onboarding template", tag: "Draft" },
      ],
    },
  },
  {
    id: "deploy",
    icon: <Globe size={17} />,
    label: "Deployment",
    headline: "From your dashboard to every inbox — automatically",
    body: "Server-side deployment means signatures are applied to outgoing emails without requiring any action from employees. Connect Google Workspace or Microsoft 365 in minutes, and every email sent from your domain carries your brand.",
    visual: {
      title: "Deployment Status",
      items: [
        { name: "Google Workspace · 18 users", tag: "Synced", active: true },
        { name: "Microsoft 365 · 6 users", tag: "Synced" },
        { name: "Last sync: 2 minutes ago", tag: "" },
        { name: "Next sync: automatic", tag: "" },
      ],
    },
  },
  {
    id: "marketing",
    icon: <Megaphone size={17} />,
    label: "Campaigns",
    headline: "Turn email signatures into a marketing channel",
    body: "Schedule banner campaigns that appear in your team's email signatures at the optimal time. Target campaigns by department, recipient type, or date range. Track impressions and clicks from a clean analytics dashboard.",
    visual: {
      title: "Active Campaigns",
      items: [
        { name: "Product Launch · 1,240 impressions", tag: "Live", active: true },
        { name: "Webinar Promo · 892 clicks", tag: "Live" },
        { name: "Q2 Offer · 3 days remaining", tag: "Scheduled" },
        { name: "End of year review · paused", tag: "Paused" },
      ],
    },
  },
  {
    id: "team",
    icon: <Users2 size={17} />,
    label: "Directory sync",
    headline: "Employee data, always up to date",
    body: "SyncSignature reads user data directly from Google Directory or Azure AD. Job titles, phone numbers, department names — all pulled automatically and kept in sync. No more outdated signatures after a company reorg.",
    visual: {
      title: "Directory Sync",
      items: [
        { name: "Sarah Johnson · Title updated ✓", tag: "Auto-synced", active: true },
        { name: "Marcus Chen · Dept. changed ✓", tag: "Auto-synced" },
        { name: "New user: Emma Williams", tag: "Deployed" },
        { name: "15 users synced today", tag: "" },
      ],
    },
  },
  {
    id: "security",
    icon: <ShieldCheck size={17} />,
    label: "Security & compliance",
    headline: "Enterprise security, without enterprise complexity",
    body: "GDPR-compliant data handling, encrypted storage, SSO/SAML support, and role-based access controls. Append legal disclaimers and compliance notices automatically — no manual oversight required.",
    visual: {
      title: "Compliance Status",
      items: [
        { name: "GDPR compliant", tag: "✓", active: true },
        { name: "SOC 2 Type II", tag: "✓" },
        { name: "Data encrypted at rest", tag: "✓" },
        { name: "SSO / SAML enabled", tag: "✓" },
      ],
    },
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(tabs[0].id);

  const activeTab = tabs.find((t) => t.id === active)!;

  return (
    <section
      id="features"
      ref={ref}
      className="py-24 bg-zinc-50/50"
      aria-label="Product features"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight"
          >
            Everything you need,<br />
            <span className="gradient-text">nothing you don&apos;t</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-zinc-500"
          >
            A complete email signature platform built for how modern teams work.
          </motion.p>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                active === tab.id
                  ? "bg-violet-600 text-white border-violet-500 shadow-sm"
                  : "bg-white text-zinc-600 border-zinc-200 hover:border-violet-200 hover:text-violet-600"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Text */}
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight mb-4">
                {activeTab.headline}
              </h3>
              <p className="text-zinc-500 text-base leading-relaxed">
                {activeTab.body}
              </p>
              <a
                href="https://app.syncsignature.com/register"
                className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
              >
                Try it for free →
              </a>
            </div>

            {/* Visual */}
            <div className="bg-white rounded-2xl border border-zinc-100 shadow-md overflow-hidden">
              <div className="bg-zinc-50 border-b border-zinc-100 px-5 py-3.5 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
                </div>
                <span className="text-xs font-medium text-zinc-400 ml-2">
                  {activeTab.visual.title}
                </span>
              </div>
              <div className="p-5 space-y-3">
                {activeTab.visual.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className={`flex items-center justify-between p-3.5 rounded-xl border ${
                      item.active
                        ? "bg-violet-50 border-violet-100"
                        : "bg-zinc-50 border-zinc-100"
                    }`}
                  >
                    <span className={`text-sm ${item.active ? "font-semibold text-violet-800" : "text-zinc-600"}`}>
                      {item.name}
                    </span>
                    {item.tag && (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        item.active
                          ? "bg-violet-100 text-violet-600"
                          : item.tag === "Active" || item.tag === "Live" || item.tag === "Synced" || item.tag === "Deployed" || item.tag === "Auto-synced" || item.tag === "✓"
                          ? "bg-emerald-50 text-emerald-600"
                          : item.tag === "Scheduled"
                          ? "bg-amber-50 text-amber-600"
                          : item.tag === "Paused" || item.tag === "Draft"
                          ? "bg-zinc-100 text-zinc-500"
                          : "bg-blue-50 text-blue-600"
                      }`}>
                        {item.tag}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
