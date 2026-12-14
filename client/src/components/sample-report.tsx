import { Check, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const TOTAL = 9;

// Made-up numbers, labelled as a sample on the page.
const topics = [
  { name: "Graphs", asked: 7, covered: false },
  { name: "Dynamic programming", asked: 6, covered: true },
  { name: "Operating systems", asked: 5, covered: false },
  { name: "SQL joins", asked: 4, covered: true },
  { name: "System design basics", asked: 2, covered: false },
];

export default function SampleReport() {
  return (
    <figure className="rounded-3xl bg-foreground p-5 text-background sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-xl font-medium">Software engineering intern</p>
        <p className="text-sm text-background/70">{TOTAL} experiences</p>
      </div>

      <ul className="mt-7 space-y-5">
        {topics.map((topic) => (
          <li key={topic.name}>
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2.5 font-medium">
                {topic.covered ? (
                  <Check aria-hidden size={18} className="shrink-0 text-background" />
                ) : (
                  <Plus aria-hidden size={18} className="shrink-0 text-accent" />
                )}
                {topic.name}
              </span>
              <span className="shrink-0 text-sm text-background/70">
                {topic.covered ? "Covered" : "To study"}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-4">
              <div aria-hidden className="flex flex-1 gap-1">
                {Array.from({ length: TOTAL }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-2.5 flex-1 rounded-full bg-background/20",
                      i < topic.asked && (topic.covered ? "bg-background" : "bg-accent"),
                    )}
                  />
                ))}
              </div>
              <span className="w-20 shrink-0 text-right text-sm text-background/70 tabular-nums">
                asked {topic.asked} of {TOTAL}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <figcaption className="mt-7 text-sm text-background/70">
        Sample report with made-up numbers
      </figcaption>
    </figure>
  );
}
