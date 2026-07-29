"use client";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award, Clock3, Layers3, Sparkles } from "lucide-react";

const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Years expertise",
    note: "Proven craft",
    icon: Award,
  },
  {
    value: 500,
    suffix: "+",
    label: "Projects delivered",
    note: "Across industries",
    icon: Layers3,
  },
  {
    value: 99,
    suffix: "%",
    label: "Quality approval",
    note: "Inspected finish",
    icon: Sparkles,
  },
  {
    value: 24,
    suffix: "H",
    label: "Quote response",
    note: "Fast & clear",
    icon: Clock3,
  },
];

function Counter({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const duration = 1500;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);
  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export function AnimatedStats() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section ref={ref} className="stats-section">
      <div className="container">
        <div className="stats-heading">
          <span>Measured by results</span>
          <p>Precision you can count on.</p>
        </div>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.article
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 26 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
            >
              <div className="stat-icon">
                <stat.icon />
              </div>
              <div>
                <strong className="display">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    active={visible}
                  />
                </strong>
                <h3>{stat.label}</h3>
                <small>{stat.note}</small>
              </div>
              <span className="stat-index">0{i + 1}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
