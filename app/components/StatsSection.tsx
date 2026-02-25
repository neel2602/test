"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "10,000+", label: "Companies & individuals", sub: "across 60+ countries" },
  { value: "75+", label: "Professional templates", sub: "fully customisable" },
  { value: "2 min", label: "Average setup time", sub: "per user deployment" },
  { value: "100%", label: "Brand consistency", sub: "across every email sent" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-700 relative overflow-hidden"
      aria-label="Key statistics"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px),
                            radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-white">
            The numbers speak for themselves
          </h2>
          <p className="mt-3 text-violet-200 text-base">
            SyncSignature powers email identity at companies of every size.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-violet-100 font-semibold text-sm">{stat.label}</div>
              <div className="mt-1 text-violet-300 text-xs">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
