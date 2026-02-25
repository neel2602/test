"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Plug2 } from "lucide-react";

const integrations = [
  {
    name: "Google Workspace",
    logo: "G",
    color: "#4285F4",
    desc: "Seamless Gmail deployment with directory sync",
  },
  {
    name: "Microsoft 365",
    logo: "M",
    color: "#0078D4",
    desc: "Outlook & Exchange Online, server-side delivery",
  },
  {
    name: "Google Directory",
    logo: "GD",
    color: "#34A853",
    desc: "Auto-populate signatures from Google user data",
  },
  {
    name: "Azure AD",
    logo: "Az",
    color: "#0090E7",
    desc: "Sync contact info from Azure Active Directory",
  },
  {
    name: "Slack",
    logo: "Sl",
    color: "#4A154B",
    desc: "Notify teams when new signatures are deployed",
  },
  {
    name: "Zapier",
    logo: "Za",
    color: "#FF4A00",
    desc: "Connect SyncSignature to your existing stack",
  },
];

export default function Integrations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="integrations"
      ref={ref}
      className="py-24 bg-zinc-50/60"
      aria-label="Integrations"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-zinc-200 mb-5"
          >
            <Plug2 size={13} />
            Native integrations
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight"
          >
            Works where your<br />
            <span className="gradient-text">team already works</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-4 text-lg text-zinc-500"
          >
            SyncSignature plugs directly into Google Workspace and Microsoft 365.
            Zero migration, zero disruption.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {integrations.map((int, i) => (
            <motion.div
              key={int.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              className="card-hover bg-white rounded-2xl border border-zinc-100 p-6 flex flex-col gap-4"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm"
                style={{ backgroundColor: int.color }}
              >
                {int.logo}
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 text-sm">{int.name}</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{int.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-zinc-400">
            More integrations coming soon ·
            <a href="mailto:hello@syncsignature.com" className="text-violet-600 hover:underline ml-1">
              Request one
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
