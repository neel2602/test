"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const logos = [
  "Accenture", "Deloitte", "PwC", "KPMG", "McKinsey",
  "HubSpot", "Notion", "Stripe", "Intercom", "Salesforce",
];

export default function TrustBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 border-y border-zinc-100 bg-white"
      aria-label="Trusted by"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-zinc-400 uppercase tracking-widest mb-10"
        >
          Trusted by teams at
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6"
        >
          {logos.map((logo, i) => (
            <motion.span
              key={logo}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              className="text-zinc-300 font-semibold text-sm tracking-wider hover:text-zinc-500 transition-colors duration-300 cursor-default select-none"
            >
              {logo}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
