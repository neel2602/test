"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rachel Torres",
    role: "IT Director",
    company: "Meridian Group",
    avatar: "RT",
    color: "#7c3aed",
    rating: 5,
    quote:
      "We used to send a company-wide email every time a signature needed updating. It was chaos. SyncSignature eliminated that entirely. Every employee's signature updates automatically — we haven't had to touch it in months.",
  },
  {
    name: "David Kim",
    role: "Head of Marketing",
    company: "Vanta Labs",
    avatar: "DK",
    color: "#4f46e5",
    rating: 5,
    quote:
      "We've turned email into a proper marketing channel. The banner campaigns have driven real pipeline. Our SDRs send hundreds of emails a day — every one of them now carries a targeted CTA. The ROI is tangible.",
  },
  {
    name: "Sophie Larkin",
    role: "Founder & Consultant",
    company: "Larkin Strategy",
    avatar: "SL",
    color: "#0ea5e9",
    rating: 5,
    quote:
      "As a solo consultant, looking polished in every email matters. SyncSignature made it easy to create a signature I'm actually proud of. The headshot maker alone was worth it — my old photo was embarrassing.",
  },
  {
    name: "James Whitfield",
    role: "VP of Operations",
    company: "StratoBuild",
    avatar: "JW",
    color: "#0891b2",
    rating: 5,
    quote:
      "The directory sync is a game changer. When someone changes department or title, their signature updates the next day. No tickets, no manual updates. Our IT team saves hours every quarter.",
  },
  {
    name: "Priya Menon",
    role: "Brand Manager",
    company: "Crescent Digital",
    avatar: "PM",
    color: "#7c3aed",
    rating: 5,
    quote:
      "Brand consistency was our biggest headache. Some employees had outdated logos, others had wrong fonts. SyncSignature solved that overnight. Now our brand standards are enforced automatically.",
  },
  {
    name: "Alex Foster",
    role: "Freelance Designer",
    company: "Self-employed",
    avatar: "AF",
    color: "#6d28d9",
    rating: 5,
    quote:
      "I've tried five different signature tools. SyncSignature is the only one where the end result actually looks like what I designed. The templates are modern and the free tier is genuinely useful.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 bg-white"
      aria-label="Customer testimonials"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight"
          >
            Loved by teams and<br />
            <span className="gradient-text">individuals alike</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 text-lg text-zinc-500"
          >
            See why thousands of professionals trust SyncSignature for their email identity.
          </motion.p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 + i * 0.09 }}
              className="card-hover break-inside-avoid bg-zinc-50 rounded-2xl border border-zinc-100 p-6 relative overflow-hidden"
            >
              <Quote
                size={32}
                className="absolute top-4 right-4 text-zinc-100"
                aria-hidden
              />

              <StarRating count={t.rating} />

              <blockquote className="mt-3 text-sm text-zinc-600 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="mt-5 flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-900">{t.name}</div>
                  <div className="text-xs text-zinc-400">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
