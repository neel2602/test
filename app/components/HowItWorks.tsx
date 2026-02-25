"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Paintbrush, Send, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Paintbrush size={24} />,
    title: "Design your signature",
    desc: "Pick a template or start from scratch. Add your logo, brand colours, social links, and promotional banners. Our drag-and-drop editor makes it effortless — no HTML knowledge required.",
    detail: "Avg. time: under 5 minutes",
  },
  {
    number: "02",
    icon: <Send size={24} />,
    title: "Deploy to your team",
    desc: "Connect your Google Workspace or Microsoft 365. SyncSignature automatically installs the correct signature for every employee — grouped by department, role, or custom rule.",
    detail: "Deploying to 100 users takes seconds",
  },
  {
    number: "03",
    icon: <TrendingUp size={24} />,
    title: "Track and optimise",
    desc: "Monitor signature impressions and banner clicks from a central analytics dashboard. Run targeted campaigns, A/B test banners, and see exactly which emails are driving results.",
    detail: "Real-time analytics dashboard",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-24 bg-white"
      aria-label="How SyncSignature works"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight"
          >
            Up and running in{" "}
            <span className="gradient-text">three steps</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 text-lg text-zinc-500"
          >
            From signup to company-wide deployment in under an hour.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(33%-1px)] right-[calc(33%-1px)] h-px bg-gradient-to-r from-violet-200 via-violet-400 to-violet-200" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.15 }}
                className="relative"
              >
                {/* Number badge */}
                <div className="relative z-10 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-200/50 flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 text-xs font-black text-violet-300">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 mb-3">{step.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-violet-500 font-semibold bg-violet-50 px-3 py-1.5 rounded-full border border-violet-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  {step.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
