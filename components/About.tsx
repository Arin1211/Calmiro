"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/* ── 3-D tilt card ─────────────────────────────────────────── */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x   = useMotionValue(0);
  const y   = useMotionValue(0);
  const sx  = useSpring(x, { stiffness: 200, damping: 28 });
  const sy  = useSpring(y, { stiffness: 200, damping: 28 });
  const rx  = useTransform(sy, [-0.5, 0.5], ["8deg", "-8deg"]);
  const ry  = useTransform(sx, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el  = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width  - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: "1000px" }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

/* ── Credential badge ───────────────────────────────────────── */
function Badge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sage-100 text-sage-600 text-xs font-medium border border-sage-200">
      <span className="w-1.5 h-1.5 rounded-full bg-sage-400" />
      {text}
    </span>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="section-pad bg-ivory-100"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8"
        >
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-sage-100 text-sage-600 text-sm font-medium border border-sage-200">
            Your Therapist
          </span>
          <h2
            id="about-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] text-ink-900 leading-snug"
          >
            Meet Bhumika MU
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard>
              <div className="glass-card p-8 relative overflow-hidden">
                {/* Ambient background blobs */}
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-sage-200/40 blur-2xl" aria-hidden="true" />
                <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-clay-100/40 blur-2xl" aria-hidden="true" />

                {/* Profile image — protected */}
                <div className="relative mb-6">
                  {/*
                    The image is rendered as a CSS background so the browser's
                    native Save Image / right-click menu has nothing to target.
                    A transparent overlay div sits on top to intercept pointer
                    events and block context-menu + drag-start.
                  */}
                  <div
                    className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-float relative select-none"
                    style={{ WebkitUserSelect: "none", userSelect: "none" }}
                  >
                    {/* Background-image approach: no <img> element exposed to right-click */}
                    <div
                      className="w-full h-full rounded-full"
                      style={{
                        backgroundImage: "url('/images/about-portrait.jpg')",
                        backgroundSize: "cover",
                        backgroundPosition: "top center",
                      }}
                      role="img"
                      aria-label="Bhumika MU — Therapist & Emotional Wellbeing Counsellor"
                    />
                    {/* Transparent overlay: blocks right-click, drag, and long-press */}
                    <div
                      className="absolute inset-0 rounded-full z-10"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      aria-hidden="true"
                    />
                  </div>
                  {/* Online badge */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex items-center gap-1.5 px-3 py-1 bg-white rounded-full text-xs font-medium text-sage-600 shadow-soft border border-sage-100 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-sage-400 animate-pulse" />
                    Available for sessions
                  </span>
                </div>

                <div className="text-center mt-5">
                  <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-1">Bhumika MU</h3>
                  <p className="text-sage-600 text-sm font-medium mb-5">Therapist & Emotional Wellbeing Counsellor</p>

                  {/* Credentials */}
                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    <Badge text="Licensed Counsellor" />
                    <Badge text="Online Therapy" />
                    <Badge text="Confidential Practice" />
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 pt-5 border-t border-ivory-200">
                    {[
                      { value: "100%", label: "Confidential" },
                      { value: "1-on-1", label: "Sessions" },
                      { value: "Online", label: "Accessible" },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p className="font-serif font-semibold text-xl text-sage-500">{stat.value}</p>
                        <p className="text-ink-300 text-xs">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-lg text-ink-700 leading-relaxed">
              Hi, I&apos;m Bhumika — and I believe that the courage to say{" "}
              <em className="font-medium text-ink-900 not-italic">&quot;something isn&apos;t right&quot;</em> is
              one of the bravest things a person can do.
            </p>
            <p className="text-ink-500 leading-relaxed">
              My work is grounded in the belief that healing isn&apos;t about being fixed — it&apos;s about
              being understood. In our sessions, there&apos;s no agenda, no rush, and no judgment. We
              move at your pace, and we go only where you&apos;re ready to go.
            </p>
            <p className="text-ink-500 leading-relaxed">
              Whether you&apos;re navigating something acute or carrying a quiet weight you&apos;ve lived
              with for years, I&apos;m here to hold that space with you — with warmth, clarity, and
              complete confidentiality.
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { icon: "🌱", title: "Warm & Non-judgmental", desc: "Every part of your experience is welcome." },
                { icon: "🔒", title: "Fully Confidential",    desc: "Your privacy is sacred and absolute." },
                { icon: "🧭", title: "Evidence-Informed",     desc: "Grounded, thoughtful therapeutic practice." },
                { icon: "💬", title: "Accessible Online",      desc: "From wherever feels right for you." },
              ].map((p) => (
                <div key={p.title} className="flex items-start gap-3 p-4 rounded-2xl bg-white/60 border border-ivory-200">
                  <span className="text-2xl leading-none mt-0.5" aria-hidden="true">{p.icon}</span>
                  <div>
                    <p className="font-semibold text-sm text-ink-800">{p.title}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
