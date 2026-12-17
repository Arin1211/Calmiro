"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const EXPERTISE = [
  { icon: "🌊", label: "Anxiety & Worry",        desc: "Racing thoughts, physical tension, the feeling that something's always wrong." },
  { icon: "🌀", label: "Stress & Overwhelm",      desc: "When everything feels like too much and you don't know where to start." },
  { icon: "🌪", label: "Overthinking",             desc: "Loops that don't stop. Decisions that feel impossible. What-ifs that take over." },
  { icon: "🌧", label: "Low Mood & Depression",   desc: "Heaviness, disconnection, losing interest in things that once mattered." },
  { icon: "🌸", label: "Confidence & Self-Worth",  desc: "Feeling like you're not enough — or too much. Struggling to trust yourself." },
  { icon: "💞", label: "Relationships",            desc: "Communication breakdowns, trust issues, emotional distance, recurring patterns." },
  { icon: "🎯", label: "Performance Anxiety",      desc: "Pressure at work, studies, or high-stakes moments that feel paralyzing." },
  { icon: "🌡", label: "Emotional Regulation",    desc: "Emotions that feel too big, or numbness where feeling should be." },
  { icon: "🔥", label: "Burnout",                  desc: "Exhaustion that sleep doesn't fix. Running on empty. Losing your sense of self." },
  { icon: "🧭", label: "Career & Life Confusion",  desc: "Feeling lost about direction, purpose, or who you want to become." },
  { icon: "🪞", label: "Self-Doubt",               desc: "The inner critic that undermines you before you've even begun." },
  { icon: "🏙", label: "Social Anxiety",           desc: "Dread around people, social situations, being perceived or misunderstood." },
  { icon: "🌱", label: "Life Transitions",         desc: "Moving through change — a new chapter, a loss, or an identity shift." },
  { icon: "🧩", label: "Adjustment Issues",        desc: "When life's changed and you haven't caught up to it yet." },
];

/* ── Card with 3-D tilt ────────────────────────────────────── */
function ExpertiseCard({
  icon,
  label,
  desc,
  delay,
}: {
  icon: string;
  label: string;
  desc: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x   = useMotionValue(0);
  const y   = useMotionValue(0);
  const sx  = useSpring(x, { stiffness: 180, damping: 24 });
  const sy  = useSpring(y, { stiffness: 180, damping: 24 });
  const rx  = useTransform(sy, [-0.5, 0.5], ["6deg", "-6deg"]);
  const ry  = useTransform(sx, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width  - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: "800px" }}
      className="group relative glass-card p-6 cursor-default hover:shadow-float transition-shadow duration-300 overflow-hidden"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-sage-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[1.25rem]" aria-hidden="true" />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-ivory-200 to-sage-100 flex items-center justify-center text-2xl mb-4 shadow-soft group-hover:scale-110 transition-transform duration-300"
        style={{ transform: "translateZ(8px)" }}
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Label */}
      <h3
        className="font-semibold text-ink-800 text-base mb-2 leading-snug"
        style={{ transform: "translateZ(4px)" }}
      >
        {label}
      </h3>

      {/* Desc */}
      <p className="text-ink-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

/* ── Section ────────────────────────────────────────────────── */
export default function ExpertiseCards() {
  return (
    <section
      id="expertise"
      className="section-pad"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #EDE8E1 100%)" }}
      aria-labelledby="expertise-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-6 max-w-2xl mx-auto"
        >
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-white/80 text-sage-600 text-sm font-medium border border-sage-200">
            What I Help With
          </span>
          <h2
            id="expertise-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] text-ink-900 leading-snug mb-4"
          >
            You don&apos;t need a diagnosis to deserve support
          </h2>
          <p className="text-ink-500 text-lg leading-relaxed">
            If something feels hard — even if you can&apos;t name it — it matters. Here&apos;s some of
            what we can work through together in online therapy.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {EXPERTISE.map((item, i) => (
            <ExpertiseCard
              key={item.label}
              icon={item.icon}
              label={item.label}
              desc={item.desc}
              delay={Math.floor(i / 4) * 0.05 + (i % 4) * 0.05}
            />
          ))}
        </div>

        {/* Soft note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-ink-300 text-sm mt-6"
        >
          Don&apos;t see your concern listed? Reach out anyway — you&apos;re always welcome to enquire.
        </motion.p>
      </div>
    </section>
  );
}
