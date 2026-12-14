const COPIES = 4;

/** Scrolls its children in a loop. Pauses on hover and for reduced motion. */
export default function Marquee({ children }: { children: React.ReactNode }) {
  return (
    <div className="group flex gap-(--gap) overflow-hidden mask-x-from-85% [--duration:30s] [--gap:3.5rem] md:[--gap:5rem]">
      {Array.from({ length: COPIES }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className="flex shrink-0 animate-marquee items-center gap-(--gap) group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {children}
        </div>
      ))}
    </div>
  );
}
