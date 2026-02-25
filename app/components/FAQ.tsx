"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How does SyncSignature deploy signatures to my team?",
    a: "SyncSignature connects to your Google Workspace or Microsoft 365 account using a secure OAuth integration. Once connected, it automatically applies the correct signature to each employee's account based on the rules you configure — no end-user action required.",
  },
  {
    q: "Will employees see the new signature immediately?",
    a: "Yes. Server-side deployment means signatures are applied to all outgoing emails automatically. For Microsoft 365, you can also use our Outlook Add-In so employees see their signature as they compose emails.",
  },
  {
    q: "Can I create different signatures for different departments?",
    a: "Absolutely. You can create unlimited signature templates and apply them to specific departments, roles, or individual users using our dynamic rules engine. Sales can have one look, Legal another — all managed from a single dashboard.",
  },
  {
    q: "Is SyncSignature secure? What happens to our employee data?",
    a: "Security is a top priority. All personal data — including contact information and headshots — is encrypted at rest and in transit. We're GDPR-compliant and will never sell your data. You can export or delete your data at any time.",
  },
  {
    q: "What's the difference between the Business and Professional plans?",
    a: "Professional is ideal for individuals who need up to 10 signatures (e.g. for multiple clients or brands). Business is designed for companies that want to deploy signatures across their entire organisation, with automated deployment, directory sync, and team dashboards.",
  },
  {
    q: "Can I try SyncSignature before committing to a paid plan?",
    a: "Yes. You can use the Free plan indefinitely — it includes access to all templates, the editor, and the headshot maker. All paid plans also come with a 14-day free trial and no credit card is required to get started.",
  },
  {
    q: "Do you support email clients other than Gmail and Outlook?",
    a: "SyncSignature works with any email client that supports HTML signatures. For automated company-wide deployment, we natively support Gmail (Google Workspace) and Outlook (Microsoft 365). For other clients, you can use our HTML export feature.",
  },
  {
    q: "What is the Agency plan and who is it for?",
    a: "The Agency plan is built for marketing agencies, MSPs, and IT consultancies that manage email signatures on behalf of multiple clients. It includes multi-workspace management, white-label options, client access controls, and a dedicated account manager.",
  },
];

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="border-b border-zinc-100 last:border-none"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-zinc-800 group-hover:text-violet-700 transition-colors pr-4">
          {faq.q}
        </span>
        <span className="shrink-0 w-6 h-6 rounded-full bg-zinc-100 group-hover:bg-violet-100 flex items-center justify-center transition-colors">
          {open ? (
            <Minus size={13} className="text-violet-600" />
          ) : (
            <Plus size={13} className="text-zinc-500 group-hover:text-violet-600 transition-colors" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-zinc-500 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="faq"
      ref={ref}
      className="py-24 bg-white"
      aria-label="Frequently asked questions"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-24">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55 }}
              className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight"
            >
              Frequently<br />
              <span className="gradient-text">asked questions</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-5 text-lg text-zinc-500 leading-relaxed"
            >
              Can&apos;t find the answer you&apos;re looking for? Reach out to our team.
            </motion.p>

            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              href="mailto:hello@syncsignature.com"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
            >
              Contact support →
            </motion.a>
          </div>

          {/* Right */}
          <div className="bg-zinc-50/50 rounded-2xl border border-zinc-100 px-8 py-2">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
