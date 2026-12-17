"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { faqs as FAQS } from "@/lib/faq";

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const answerId = `faq-answer-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-ivory-200 last:border-0"
    >
      <h3>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left py-5 flex items-start justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-inset rounded-lg"
        aria-expanded={open}
        aria-controls={answerId}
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
      </h3>

      {/* Always rendered so answers are in the server HTML for crawlers; only height animates. */}
      <motion.div
        id={answerId}
        role="region"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-ink-500 text-sm leading-relaxed max-w-2xl">{a}</p>
      </motion.div>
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
