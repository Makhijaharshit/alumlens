import Marquee from "@/components/ui/marquee";
import { companies } from "@/lib/companies";

export default function CompanySlider() {
  return (
    <section className="py-8 md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-7">
        <h2 className="px-4 text-center text-sm text-muted-foreground">
          Companies we'd like to cover first
        </h2>
        <Marquee>
          {companies.map((company) => (
            <span
              key={company}
              className="text-2xl font-semibold tracking-tight text-foreground/55"
            >
              {company}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
