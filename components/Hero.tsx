"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const BOOKING_URL  = "https://form.jotform.com/261215540830044";
const WHATSAPP_URL = "https://wa.me/918317434946";

/* ── Animated 3-D orb visual ───────────────────────────────── */
function CalmVisual() {
  return (
    <div
      className="relative w-full max-w-[340px] aspect-square mx-auto"
      aria-hidden="true"
      style={{ perspective: "900px" }}
    >
      {/* Outermost slow-spinning ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-sage-200/60"
        animate={{ rotateY: 360, rotateX: 12 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d" }}
      />

      {/* Background gradient blob */}
      <motion.div
        className="absolute inset-8 blob bg-gradient-to-br from-sage-100 via-ivory-200 to-clay-100 opacity-60"
        animate={{ scale: [1, 1.06, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Large central orb */}
      <motion.div
        className="absolute inset-12 rounded-full bg-gradient-to-br from-sage-200 via-sage-300 to-sage-400 shadow-glow"
        animate={{
          scale: [1, 1.04, 1],
          boxShadow: [
            "0 0 40px rgba(122,158,126,0.18)",
            "0 0 70px rgba(122,158,126,0.32)",
            "0 0 40px rgba(122,158,126,0.18)",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Inner glass highlight */}
      <motion.div
        className="absolute inset-[4.5rem] rounded-full glass-card flex items-center justify-center"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d", transform: "translateZ(24px)" }}
      >
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <path
            d="M32 8C20 20 12 26 12 36C12 46 21 54 32 54C43 54 52 46 52 36C52 26 44 20 32 8Z"
            fill="url(#leafGrad)"
            opacity="0.85"
          />
          <line x1="32" y1="54" x2="32" y2="62" stroke="#7A9E7E" strokeWidth="2" strokeLinecap="round"/>
          <defs>
            <linearGradient id="leafGrad" x1="32" y1="8" x2="32" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B4C9B0"/>
              <stop offset="1" stopColor="#62876A"/>
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Floating small orb – top right */}
      <motion.div
        className="absolute top-4 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-clay-100 to-clay-200 shadow-soft opacity-80"
        animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ transform: "translateZ(36px)" }}
      />

      {/* Floating small orb – bottom left */}
      <motion.div
        className="absolute bottom-8 left-3 w-8 h-8 rounded-full bg-gradient-to-br from-sage-100 to-sage-300 shadow-soft opacity-70"
        animate={{ y: [0, 9, 0], x: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ transform: "translateZ(20px)" }}
      />

      {/* Floating dots */}
      {[
        { top: "14%", left: "12%", size: 5,  delay: 0.5 },
        { top: "78%", left: "72%", size: 4,  delay: 1.5 },
        { top: "30%", left: "82%", size: 6,  delay: 0.8 },
        { top: "60%", left: "10%", size: 4,  delay: 2.2 },
      ].map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-sage-300/70"
          style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.4, 1] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: dot.delay }}
        />
      ))}

      {/* Orbiting ring */}
      <motion.div
        className="absolute inset-4 rounded-full border border-dashed border-sage-200/50"
        animate={{ rotate: -360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

const HEADLINE_WORDS = [
  "Feeling", "overwhelmed,", "lost,", "or", "stretched", "thin?",
  "You", "don't", "have", "to", "carry", "it", "alone."
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY }  = useScroll();
  const yParallax    = useTransform(scrollY, [0, 400], [0, -40]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-[68px]"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-ivory" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, #D4E3D0 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, #EDD5BC 0%, transparent 50%)`,
        }}
        aria-hidden="true"
      />

      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-sage-100/40 blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-clay-100/30 blur-3xl animate-float-slow" />
      </div>

      {/* Main content */}
      <div
        ref={containerRef}
        className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left — copy */}
          <div className="order-2 lg:order-1">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-sage-100/80 border border-sage-200 text-sage-600 text-sm font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sage-400 animate-pulse" />
              Online therapy in India · Private sessions
            </motion.div>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[3rem] leading-[1.2] text-ink-900 mb-4"
            >
              {HEADLINE_WORDS.map((word, i) => (
                <Fragment key={i}>
                {/* Real space between words so crawlers read "Feeling overwhelmed", not "Feelingoverwhelmed" */}
                {i > 0 && " "}
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word === "alone." ? (
                    <em className="not-italic text-gradient-sage">{word}</em>
                  ) : word}
                </motion.span>
                </Fragment>
              ))}
            </h1>

            {/* Sub-copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-ink-500 text-base leading-relaxed mb-6 max-w-md"
            >
              Whatever you&apos;re carrying — anxiety, numbness, confusion, or just a quiet heaviness
              you can&apos;t explain — this is a space where you can put it down. Together. One-on-one
              online counselling with psychologist Bhumika MU, from anywhere in India.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-3 mb-5"
            >
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sage-500 hover:bg-sage-600 text-white font-semibold text-sm shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
              >
                Book a Session
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-sage-300 bg-white/60 backdrop-blur-sm text-sage-600 font-semibold text-sm hover:bg-sage-50 hover:border-sage-400 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Enquire on WhatsApp
              </a>
            </motion.div>

            {/* Privacy microcopy */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex items-center gap-2 text-xs text-ink-300"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M7 1L2 3.5v3.25C2 9.8 4.15 12.35 7 13c2.85-.65 5-3.2 5-6.25V3.5L7 1z" fill="#7A9E7E" opacity="0.7"/>
                <path d="M5 7l1.5 1.5L9 5.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              All enquiries are private. No data is shared. You can reach out anonymously.
            </motion.p>
          </div>

          {/* Right — 3-D visual */}
          <motion.div
            className="order-1 lg:order-2 hidden lg:flex justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: yParallax }}
          >
            <CalmVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
