"use client";

// Reveal.tsx: scroll animations used by every section below the hero
// - <Reveal>: one block fades in, rises a little and comes into focus (slight blur -> sharp)
// - <RevealGroup> + <RevealItem>: children appear one after another (cards, list items)
// Runs once per element. Visitors with "reduce motion" turned on get a plain fade, no movement
// (MotionConfig reducedMotion="user" turns off the movement for them).
import { MotionConfig, motion, type Variants } from "motion/react";

// Slow start-and-settle curve: moves quickly, then glides into place
const EASE = [0.22, 1, 0.36, 1] as const;

// Start animating when 15% of the element is on screen
const VIEWPORT = { once: true, amount: 0.15 } as const;

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  // "delay" comes from the custom prop (seconds), so <Reveal delay={0.1}> works
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE, delay },
  }),
};

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number; // seconds
};

export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        variants={item}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        custom={delay}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

// Parent: tells its <RevealItem> children to animate 0.12s apart
export function RevealGroup({
  children,
  className,
  stagger = 0.12,
}: Props & { stagger?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={{ show: { transition: { staggerChildren: stagger } } }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function RevealItem({ children, className }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} variants={item}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

// Section heading: the title rises up out of an invisible line (a "mask reveal"),
// then a short accent line draws itself underneath
export function RevealHeading({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode; // optional link shown on the right, e.g. "View all projects"
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        <div>
          {/* overflow-hidden is the "mask": the title is hidden below it until it slides up */}
          <div className="overflow-hidden pb-1">
            <motion.h2
              className="text-3xl font-bold sm:text-4xl"
              variants={{
                hidden: { y: "110%" },
                show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {title}
            </motion.h2>
          </div>

          <motion.span
            className="section-line mt-3 block h-[3px] w-14 origin-left rounded-full"
            variants={{
              hidden: { scaleX: 0 },
              show: {
                scaleX: 1,
                transition: { duration: 0.7, delay: 0.35, ease: EASE },
              },
            }}
          />
        </div>

        {action && (
          <motion.div
            className="pb-1"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.8, delay: 0.5 } },
            }}
          >
            {action}
          </motion.div>
        )}
      </motion.div>
    </MotionConfig>
  );
}
