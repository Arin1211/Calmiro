"use client";

import { motion } from "framer-motion";

const BOOKING_URL  = "https://form.jotform.com/261215540830044";
const WHATSAPP_URL = "https://wa.me/918317434946";

const DETAILS = [
  { icon: "🌐", label: "Format",      value: "Online (Secure Video Call)" },
  { icon: "🔒", label: "Privacy",     value: "Fully Confidential" },
  { icon: "⏱",  label: "Duration",    value: "45 – 50 Minutes" },
  { icon: "🧑",  label: "Style",       value: "One-on-One" },
  { icon: "💞",  label: "Also offers", value: "Couple & Relationship Counselling" },
  { icon: "📅",  label: "Scheduling",  value: "Flexible — you choose what works" },
];

export default function SessionDetails() {
  return (
    <section
      id="sessions"
      className="section-pad"
      style={{ background: "linear-gradient(160deg, #EDE8E1 0%, #FAF7F2 100%)" }}
      aria-labelledby="sessions-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/80 text-sage-600 text-sm font-medium border border-sage-200">
              Session Details
            </span>
            <h2
              id="sessions-heading"
              className="font-serif text-3xl sm:text-4xl text-ink-900 leading-snug mb-5"
            >
              A quiet space,{" "}
              <em className="not-italic text-gradient-sage">45 minutes</em>,
              built entirely around you
            </h2>
            <p className="text-ink-500 leading-relaxed mb-6">
              Each session is fully private, judgment-free, and structured around what you need
              that day — not a fixed script. Whether you want to talk, process, reflect, or just
              be heard, that&apos;s where we begin.
            </p>
            <p className="text-ink-400 text-sm leading-relaxed mb-8">
              Couple and relationship counselling is also available for those navigating relational
              challenges together. Reach out to discuss what format suits your situation.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-sage-500 hover:bg-sage-600 text-white font-semibold shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
              >
                Book a Session
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-sage-300 text-sage-600 font-semibold hover:bg-sage-50 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
              >
                Ask a Question
              </a>
            </div>
          </motion.div>

          {/* Detail cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {DETAILS.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="glass-card p-5 flex items-start gap-4"
              >
                <span className="text-2xl leading-none mt-0.5 shrink-0" aria-hidden="true">{d.icon}</span>
                <div>
                  <p className="text-xs font-medium text-ink-300 uppercase tracking-wider mb-0.5">{d.label}</p>
                  <p className="font-semibold text-ink-800 text-sm leading-snug">{d.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
