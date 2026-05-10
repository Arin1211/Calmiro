"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "Is everything I share completely confidential?",
    a: "Yes — completely. Everything discussed in our sessions remains strictly private. Your information is never shared, stored externally, or passed to any third party. What you share with Bhumika stays with Bhumika.",
  },
  {
    q: "How do I book a session?",
    a: "Simply click 'Book a Session' and fill in the short booking form. Bhumika will reach out over WhatsApp or email to confirm your slot and answer any questions before you begin.",
  },
  {
    q: "Are sessions online? What do I need?",
    a: "All sessions are conducted online via a secure, private video call. You just need a device with a camera and microphone, a stable internet connection, and a quiet space. No special software or downloads are required.",
  },
  {
    q: "What if I don't know exactly what I'm feeling or why I need help?",
    a: "That's completely okay — and honestly, very common. You don't need to have the words or a clear reason. Many people begin sessions simply feeling 'off' or overwhelmed without knowing why. Bhumika will help you explore and understand what you're going through, at your pace.",
  },
  {
    q: "How long is each session?",
    a: "Each session is 45 to 50 minutes. This is a focused, meaningful amount of time — enough to go deep without feeling rushed. Sessions are scheduled at a time that works for you.",
  },
  {
    q: "Can I enquire anonymously before booking?",
    a: "Yes. You can reach out on WhatsApp or email without sharing personal details. You're welcome to ask questions, express concerns, or simply say you're not sure — no commitment or explanation needed.",
  },
  {
    q: "How often should I come to sessions?",
    a: "There's no fixed rule. Many people start weekly and adjust from there. Some prefer fortnightly sessions. We'll figure out what feels right for you together — this is your process, and you set the pace.",
  },
  {
    q: "Do you offer couple or relationship counselling?",
    a: "Yes, relationship and couple counselling is available. If you and your partner (or someone close to you) are navigating relational difficulties, you're welcome to enquire about joint sessions. Please reach out to discuss what might work best.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-ivory-200 last:border-0"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left py-5 flex items-start justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-inset rounded-lg"
        aria-expanded={open}
      >
        <span className="font-medium text-ink-800 text-[15px] leading-snug group-hover:text-ink-900 transition-colors">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 w-6 h-6 rounded-full bg-sage-100 flex items-center justify-center text-sage-500 mt-0.5"
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-ink-500 text-sm leading-relaxed max-w-2xl">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-pad bg-ivory-100"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-6"
        >
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-sage-100 text-sage-600 text-sm font-medium border border-sage-200">
            Common Questions
          </span>
          <h2
            id="faq-heading"
            className="font-serif text-3xl sm:text-4xl text-ink-900 leading-snug"
          >
            Things people often wonder
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="glass-card px-6 md:px-8 py-2 divide-y-0">
          {FAQS.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>

        {/* Still have questions */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-ink-400 text-sm mt-5"
        >
          Still have a question?{" "}
          <a
            href="https://wa.me/918317434946"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sage-500 hover:text-sage-600 font-medium underline underline-offset-2"
          >
            Reach out on WhatsApp — no formality needed.
          </a>
        </motion.p>
      </div>
    </section>
  );
}
