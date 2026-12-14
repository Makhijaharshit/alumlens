import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import PageHeading from "@/components/page-heading";
import { companies } from "@/lib/companies";
import { comingSoon } from "@/lib/features";

export default function CompaniesPage() {
  return (
    <section className="mx-auto w-full max-w-[74rem] px-4 pt-10 pb-20 md:pt-16">
      <title>Companies | AlumLens</title>
      <PageHeading title="Find out what each company asks">
        <p>
          Every company gets a page with its usual rounds, the topics it tests most, and the
          experiences seniors wrote.
        </p>
      </PageHeading>
      <ul className="mt-12 grid border-t border-border md:grid-cols-2 md:gap-x-16">
        {companies.map((company) => (
          <li key={company} className="border-b border-border">
            <Link
              to={comingSoon("companies")}
              className="group flex items-center justify-between gap-4 py-5"
            >
              <span>
                <span className="block text-2xl font-medium tracking-tight">{company}</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  No experiences yet
                </span>
              </span>
              <span
                aria-hidden
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-accent"
              >
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
