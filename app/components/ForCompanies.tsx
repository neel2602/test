"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Users,
  RefreshCw,
  BarChart3,
  Shield,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: <Users size={22} />,
    title: "Company-wide deployment",
    desc: "Push signatures to every employee simultaneously — no chasing individuals, no manual installs. One click and the whole organisation is updated.",
  },
  {
    icon: <RefreshCw size={22} />,
    title: "Always in sync",
    desc: "Connect your Google Workspace or Microsoft 365 directory. When an employee changes role or department, their signature updates automatically.",
  },
  {
    icon: <Building2 size={22} />,
    title: "Department-level control",
    desc: "Create distinct signature templates for Sales, Legal, Support, and Executives — each with their own layout, branding, and promotional banners.",
  },
  {
    icon: <BarChart3 size={22} />,
    title: "Signature analytics",
    desc: "Track clicks, impressions, and banner performance. Know which campaigns are driving engagement and optimise accordingly.",
  },
  {
    icon: <Shield size={22} />,
    title: "Legal & compliance",
    desc: "Automatically append email disclaimers and regulatory notices to every outbound email — reducing legal risk without manual oversight.",
  },
  {
    icon: <Zap size={22} />,
    title: "Campaign scheduling",
    desc: "Turn every email into a marketing touchpoint. Schedule rotating banners to promote events, offers, or announcements — targeted by team or recipient.",
  },
];

export default function ForCompanies() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="for-companies"
      ref={ref}
      className="py-24 bg-white"
      aria-label="For companies"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-violet-50 text-violet-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-violet-100 mb-5"
          >
            <Building2 size={13} />
            For companies
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl lg:text-5xl font-extrabold text-zinc-900 leading-tight tracking-tight"
          >
            Total control over your<br />
            <span className="gradient-text">company email identity</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-lg text-zinc-500 leading-relaxed"
          >
            IT teams get centralised control. Marketing teams get a new branded channel.
            Employees get signatures that update themselves. Everybody wins.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.09 }}
              className="card-hover group bg-zinc-50 hover:bg-white rounded-2xl p-6 border border-zinc-100 hover:border-violet-100"
            >
              <div className="w-11 h-11 rounded-xl bg-violet-100 group-hover:bg-violet-600 text-violet-600 group-hover:text-white flex items-center justify-center transition-all duration-300 mb-5">
                {f.icon}
              </div>
              <h3 className="font-semibold text-zinc-900 text-[15px] mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <a
            href="https://app.syncsignature.com/register"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-sm hover:shadow-violet-200 hover:shadow-md transition-all duration-200"
          >
            Set up your company
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-zinc-500 hover:text-violet-600 transition-colors underline underline-offset-4"
          >
            View Business pricing →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
