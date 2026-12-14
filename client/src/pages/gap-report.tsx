import PageHeading from "@/components/page-heading";
import SampleReport from "@/components/sample-report";
import ArrowLink from "@/components/ui/arrow-link";
import { comingSoon } from "@/lib/features";

export default function GapReportPage() {
  return (
    <section className="mx-auto grid w-full max-w-[74rem] items-center gap-12 px-4 pt-10 pb-20 md:pt-16 lg:grid-cols-2 lg:gap-16">
      <title>Gap report | AlumLens</title>
      <div>
        <PageHeading title="See what to study next, and why">
          <p>
            Your gap report ranks topics by how often a company tested them. Each one links to the
            experiences it came from, so you can read them yourself.
          </p>
          <p>
            If fewer than three seniors have written about a company, we'll tell you there isn't
            enough data yet.
          </p>
        </PageHeading>
        <ArrowLink to={comingSoon("gap-report")} className="mt-8">
          Upload my resume
        </ArrowLink>
      </div>
      <SampleReport />
    </section>
  );
}
