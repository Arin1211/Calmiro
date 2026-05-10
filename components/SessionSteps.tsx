"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Fill the booking form",
    desc:  "A simple, private form asking only what's needed to match you with the right session time. Takes under two minutes.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="5" y="4" width="18" height="20" rx="3" fill="#7A9E7E" opacity="0.15"/>
        <rect x="5" y="4" width="18" height="20" rx="3" stroke="#62876A" strokeWidth="1.5"/>
        <path d="M10 10h8M10 14h8M10 18h5" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Confirmation over WhatsApp or email",
    desc:  "Bhumika will reach out personally to confirm your session time and answer any questions you might have.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3C8.5 3 4 7.5 4 13c0 1.8.5 3.5 1.3 5L4 24l6.2-1.3C11.5 23.5 12.7 24 14 24c5.5 0 10-4.5 10-10S19.5 3 14 3z" fill="#7A9E7E" opacity="0.15"/>
        <path d="M14 3C8.5 3 4 7.5 4 13c0 1.8.5 3.5 1.3 5L4 24l6.2-1.3C11.5 23.5 12.7 24 14 24c5.5 0 10-4.5 10-10S19.5 3 14 3z" stroke="#62876A" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M10 13.5l2.5 2.5L18 10.5" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Join your private online session",
    desc:  "Via a secure video call — no downloads, no complications. Just you, a quiet space, and an open conversation.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="7" width="16" height="12" rx="2.5" fill="#7A9E7E" opacity="0.15"/>
        <rect x="3" y="7" width="16" height="12" rx="2.5" stroke="#62876A" strokeWidth="1.5"/>
        <path d="M19 10.5l6-3v13l-6-3" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Continue at your own pace",
    desc:  "Healing isn't linear. We meet as often as feels right — weekly, fortnightly, or as needed. You lead the rhythm.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 5C9 5 5 9 5 14s4 9 9 9 9-4 9-9-4-9-9-9z" fill="#7A9E7E" opacity="0.15"/>
        <path d="M14 5C9 5 5 9 5 14s4 9 9 9 9-4 9-9-4-9-9-9z" stroke="#62876A" strokeWidth="1.5"/>
        <path d="M14 9v5.5l3.5 3.5" stroke="#62876A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function SessionSteps() {
  return (
    <section
      id="how-it-works"
      className="section-pad bg-ivory-100"
      aria-labelledby="steps-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-7 max-w-xl mx-auto"
        >
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-sage-100 text-sage-600 text-sm font-medium border border-sage-200">
            How Sessions Work
          </span>
          <h2
            id="steps-heading"
            className="font-serif text-3xl sm:text-4xl text-ink-900 leading-snug"
          >
            Starting is simpler than you think
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div
            className="hidden lg:block absolute top-14 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Mobile connector */}
                {i < STEPS.length - 1 && (
                  <div
                    className="sm:hidden absolute left-7 top-full h-6 w-px bg-sage-200"
                    aria-hidden="true"
                  />
                )}

                <div className="glass-card p-6 h-full flex flex-col items-start gap-4 hover:shadow-float transition-shadow duration-300">
                  {/* Step number */}
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-sage-100/80 border border-sage-200 flex items-center justify-center shadow-soft relative z-10">
                      {step.icon}
                    </div>
                    <span className="font-mono text-xs font-bold text-sage-300 tracking-widest">
                      {step.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-ink-800 text-base mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-ink-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Reassurance note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="text-ink-400 text-sm">
            Not sure you&apos;re ready? That&apos;s okay too.{" "}
            <a
              href="https://wa.me/918317434946"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage-500 hover:text-sage-600 font-medium underline underline-offset-2"
            >
              You can always enquire first, no commitment needed.
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
