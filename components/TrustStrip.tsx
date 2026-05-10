"use client";

import { motion } from "framer-motion";

const TRUST_ITEMS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2L3 5.5v4.75C3 14.7 6.5 18.7 11 20c4.5-1.3 8-5.3 8-9.75V5.5L11 2z" fill="#7A9E7E" opacity="0.18"/>
        <path d="M11 2L3 5.5v4.75C3 14.7 6.5 18.7 11 20c4.5-1.3 8-5.3 8-9.75V5.5L11 2z" stroke="#62876A" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M8 11l2 2 4-4" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Private & Confidential",
    desc:  "Everything shared stays between you and Bhumika.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="16" height="16" rx="3" fill="#7A9E7E" opacity="0.12"/>
        <rect x="3" y="3" width="16" height="16" rx="3" stroke="#62876A" strokeWidth="1.5"/>
        <circle cx="11" cy="11" r="3.5" stroke="#62876A" strokeWidth="1.5"/>
        <path d="M16.5 16.5l-2.5-2.5" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: "Online Sessions",
    desc:  "From the comfort of wherever feels safe for you.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="9" r="4" fill="#7A9E7E" opacity="0.15"/>
        <circle cx="11" cy="9" r="4" stroke="#62876A" strokeWidth="1.5"/>
        <path d="M5 19c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: "One-on-One Support",
    desc:  "Dedicated, undivided attention in every session.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 3C7 3 4 6 4 10c0 3 1.5 5.5 4 7l1 2h4l1-2c2.5-1.5 4-4 4-7 0-4-3-7-7-7z" fill="#7A9E7E" opacity="0.14"/>
        <path d="M11 3C7 3 4 6 4 10c0 3 1.5 5.5 4 7l1 2h4l1-2c2.5-1.5 4-4 4-7 0-4-3-7-7-7z" stroke="#62876A" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M8.5 10l1.5 1.5L13 9" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Judgment-Free Space",
    desc:  "No filters needed. All of you is welcome here.",
  },
];

export default function TrustStrip() {
  return (
    <section
      className="relative z-10 -mt-6 pb-4 px-4"
      aria-label="Why choose Calmiro"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card px-6 py-6 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4"
        >
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center gap-2"
            >
              <div className="w-11 h-11 rounded-2xl bg-sage-100/70 flex items-center justify-center shadow-soft">
                {item.icon}
              </div>
              <p className="font-semibold text-ink-800 text-sm leading-snug">{item.label}</p>
              <p className="text-ink-300 text-xs leading-snug hidden md:block">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
