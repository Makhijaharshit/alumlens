import { motion } from "motion/react";
import ArrowLink from "@/components/ui/arrow-link";

// Placeholder initials. Swap for real contributors once they've agreed to appear.
const seniors = [
  { initials: "AS", className: "bg-neutral-200" },
  { initials: "RK", className: "bg-orange-200" },
  { initials: "PM", className: "bg-black text-white" },
  { initials: "NJ", className: "bg-accent" },
];

const enter = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section className="relative isolate px-4 pt-12 pb-10 before:absolute before:inset-x-0 before:top-4 before:-z-10 before:h-full before:rounded-full before:bg-linear-to-r before:from-neutral-200 before:via-white before:to-orange-200 before:blur-3xl md:pt-20 md:pb-14">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-5 sm:gap-6">
          <motion.h1
            {...enter()}
            className="text-5xl leading-[1.08] font-medium tracking-tight text-balance md:text-7xl lg:text-8xl"
          >
            Prep with seniors who{" "}
            <span className="font-serif font-normal italic">sat that interview</span>
          </motion.h1>
          <motion.p
            {...enter(0.1)}
            className="max-w-2xl text-base text-pretty text-muted-foreground md:text-lg"
          >
            AlumLens collects real interview experiences from SGSITS seniors, then checks your
            resume against what each company asked them.
          </motion.p>
        </div>
        <motion.div
          {...enter(0.2)}
          className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-8"
        >
          <ArrowLink to="/gap-report">Get my gap report</ArrowLink>
          <div className="flex items-center gap-4">
            <div aria-hidden className="flex -space-x-2">
              {seniors.map((senior) => (
                <span
                  key={senior.initials}
                  className={`flex size-10 items-center justify-center rounded-full border-2 border-white text-xs font-semibold ${senior.className}`}
                >
                  {senior.initials}
                </span>
              ))}
            </div>
            <p className="max-w-44 text-left text-sm text-muted-foreground">
              Every senior is verified before they post
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
