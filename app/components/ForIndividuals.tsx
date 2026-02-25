"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserCircle, Palette, Download, Star } from "lucide-react";

const perks = [
  {
    icon: <Palette size={20} />,
    title: "75+ designer templates",
    desc: "Start with a professionally designed template and make it yours in minutes. No design skills needed.",
  },
  {
    icon: <UserCircle size={20} />,
    title: "AI headshot maker",
    desc: "Transform any photo into a polished professional headshot — consistent, high-quality, and ready for your signature.",
  },
  {
    icon: <Download size={20} />,
    title: "One-click install",
    desc: "Install directly into Gmail or Outlook with our Chrome extension. Your signature is live in under 60 seconds.",
  },
  {
    icon: <Star size={20} />,
    title: "Built for personal branding",
    desc: "Freelancers, consultants, and entrepreneurs — your email signature is your first impression. Make it memorable.",
  },
];

export default function ForIndividuals() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="for-individuals"
      ref={ref}
      className="py-24 bg-zinc-50/60"
      aria-label="For individuals"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-indigo-100 mb-5"
            >
              <UserCircle size={13} />
              For individuals
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl lg:text-5xl font-extrabold text-zinc-900 leading-tight tracking-tight"
            >
              Your email signature<br />
              <span className="gradient-text">works for you</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 text-lg text-zinc-500 leading-relaxed"
            >
              Stand out in every inbox. SyncSignature makes it effortless to build
              a signature that reflects your personal brand — from freelancers sending
              proposals to executives closing deals.
            </motion.p>

            <div className="mt-10 space-y-5">
              {perks.map((perk, i) => (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.25 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    {perk.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900 text-sm">{perk.title}</h3>
                    <p className="text-sm text-zinc-500 mt-0.5 leading-relaxed">{perk.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-10"
            >
              <a
                href="https://app.syncsignature.com/register"
                className="inline-flex items-center gap-2 bg-white border border-zinc-200 hover:border-violet-300 text-zinc-800 hover:text-violet-700 text-sm font-semibold px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
              >
                Create your free signature
              </a>
              <p className="text-xs text-zinc-400 mt-3">Free forever · No credit card required</p>
            </motion.div>
          </div>

          {/* Right: signature preview mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 animate-float">
              {/* Email signature preview */}
              <div className="border-t border-zinc-100 pt-6">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xl shrink-0 shadow-md">
                    JD
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="text-base font-bold text-zinc-900">Jane Doe</div>
                    <div className="text-sm text-violet-600 font-medium">Head of Growth · Acme Corp</div>
                    <div className="mt-2 flex flex-col gap-1">
                      <span className="text-xs text-zinc-500">📧 jane@acme.com</span>
                      <span className="text-xs text-zinc-500">📞 +1 (555) 123 4567</span>
                      <span className="text-xs text-zinc-500">🌐 acme.com</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      {["in", "tw", "gh"].map((s) => (
                        <div
                          key={s}
                          className="w-6 h-6 rounded-md bg-zinc-100 text-zinc-500 flex items-center justify-center text-[10px] font-bold hover:bg-violet-100 hover:text-violet-600 transition-colors cursor-pointer"
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Banner */}
                <div className="mt-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-white text-xs flex items-center justify-between">
                  <div>
                    <div className="font-semibold">🚀 New webinar: Scaling Growth in 2025</div>
                    <div className="opacity-80 mt-0.5">Register now · Limited spots</div>
                  </div>
                  <div className="shrink-0 bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors">
                    Join
                  </div>
                </div>
              </div>

              {/* Template indicator */}
              <div className="mt-4 flex items-center gap-2">
                <div className="text-[10px] text-zinc-400">Template:</div>
                <div className="text-[10px] font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">Modern Pro</div>
                <div className="ml-auto text-[10px] text-zinc-300">1 of 75+ templates</div>
              </div>
            </div>

            {/* Decorative card behind */}
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-violet-50 rounded-2xl border border-violet-100 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
