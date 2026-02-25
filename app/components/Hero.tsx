"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

const bullets = [
  "No HTML coding required",
  "Deploys to every employee instantly",
  "Google Workspace & Microsoft 365 ready",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
      aria-label="Hero"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background:
            "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 20%, #e0e7ff 50%, #f5f3ff 80%, #faf5ff 100%)",
        }}
      />

      {/* Decorative orbs */}
      <div
        className="absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/3 -right-32 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #4f46e5, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 bg-violet-100 border border-violet-200 text-violet-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-8 shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
          Trusted by 10,000+ professionals worldwide
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-zinc-900 leading-[1.07] tracking-tight max-w-4xl"
        >
          Every email.<br />
          <span className="gradient-text">One brand.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 text-xl text-zinc-600 leading-relaxed max-w-2xl"
        >
          SyncSignature gives your company a single place to create, deploy, and update
          professional email signatures — for every employee, on every platform, automatically.
        </motion.p>

        {/* Bullets */}
        <motion.ul
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2"
        >
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
              <CheckCircle2 size={15} className="text-violet-500 shrink-0" />
              {b}
            </li>
          ))}
        </motion.ul>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="https://app.syncsignature.com/register"
            className="group inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-violet-200 hover:shadow-violet-300 transition-all duration-250 animate-glow"
          >
            Start for free
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </a>
          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold text-zinc-700 hover:text-violet-700 transition-colors duration-200 px-4 py-3.5"
          >
            <span className="w-8 h-8 rounded-full bg-white shadow-sm border border-zinc-200 flex items-center justify-center group-hover:border-violet-300 group-hover:bg-violet-50 transition-all duration-200">
              <Play size={12} className="ml-0.5 text-zinc-600 group-hover:text-violet-600 transition-colors" />
            </span>
            See how it works
          </a>
        </motion.div>

        {/* Product UI mockup */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-20 w-full max-w-5xl"
        >
          <div className="relative animate-float">
            {/* Browser chrome */}
            <div className="bg-white rounded-2xl shadow-2xl shadow-violet-100/50 border border-zinc-200/80 overflow-hidden">
              {/* Browser bar */}
              <div className="h-10 bg-zinc-50 border-b border-zinc-100 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4 h-6 bg-zinc-100 rounded-md flex items-center px-3">
                  <span className="text-xs text-zinc-400">app.syncsignature.com</span>
                </div>
              </div>

              {/* Dashboard mockup */}
              <div className="grid grid-cols-12 min-h-[380px] bg-zinc-50/30">
                {/* Sidebar */}
                <div className="col-span-2 bg-white border-r border-zinc-100 p-4 space-y-1 hidden sm:block">
                  {["Dashboard", "Signatures", "Templates", "Team", "Analytics", "Settings"].map(
                    (item, i) => (
                      <div
                        key={item}
                        className={`text-xs rounded-md px-3 py-2 font-medium transition-colors ${
                          i === 1
                            ? "bg-violet-50 text-violet-700"
                            : "text-zinc-500 hover:text-zinc-700"
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>

                {/* Main content */}
                <div className="col-span-12 sm:col-span-10 p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <div className="h-5 w-32 bg-zinc-900 rounded text-xs font-semibold text-zinc-900 flex items-center px-2">
                        <span className="text-sm font-bold text-zinc-800">Signatures</span>
                      </div>
                      <div className="text-xs text-zinc-400 mt-1">24 signatures · 3 templates active</div>
                    </div>
                    <div className="h-8 px-4 bg-violet-600 rounded-lg flex items-center text-white text-xs font-semibold shadow-sm">
                      + New signature
                    </div>
                  </div>

                  {/* Signature cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { name: "Sarah Johnson", role: "Head of Sales", dept: "Sales", color: "#7c3aed" },
                      { name: "Marcus Chen", role: "Lead Engineer", dept: "Engineering", color: "#4f46e5" },
                      { name: "Emma Williams", role: "Marketing Director", dept: "Marketing", color: "#0ea5e9" },
                    ].map((person) => (
                      <div
                        key={person.name}
                        className="bg-white rounded-xl border border-zinc-100 p-4 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                            style={{ backgroundColor: person.color }}
                          >
                            {person.name[0]}
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-zinc-800">{person.name}</div>
                            <div className="text-[11px] text-zinc-400">{person.role}</div>
                          </div>
                        </div>
                        <div className="h-px bg-zinc-50 mb-3" />
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${person.color}15`,
                              color: person.color,
                            }}
                          >
                            {person.dept}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-medium">● Active</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stats row */}
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[
                      { label: "Emails sent", value: "48.2k" },
                      { label: "Click rate", value: "6.4%" },
                      { label: "Team members", value: "24" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white rounded-xl border border-zinc-100 p-3 text-center shadow-sm">
                        <div className="text-base font-bold text-zinc-900">{stat.value}</div>
                        <div className="text-[10px] text-zinc-400 mt-0.5">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -right-4 top-16 bg-white rounded-xl shadow-lg border border-zinc-100 px-4 py-3 hidden lg:flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                <CheckCircle2 size={16} className="text-emerald-500" />
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-800">All signatures updated</div>
                <div className="text-[10px] text-zinc-400">Deployed to 24 employees</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute -left-4 bottom-16 bg-white rounded-xl shadow-lg border border-zinc-100 px-4 py-3 hidden lg:flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-violet-50 rounded-lg flex items-center justify-center">
                <span className="text-lg">📈</span>
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-800">+18% signature clicks</div>
                <div className="text-[10px] text-zinc-400">vs last month</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
