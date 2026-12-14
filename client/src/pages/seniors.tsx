import PageHeading from "@/components/page-heading";
import ArrowLink from "@/components/ui/arrow-link";
import { comingSoon } from "@/lib/features";

const promises = [
  {
    title: "Finished processes only",
    body: "Nothing about an ongoing on-campus drive is ever posted.",
  },
  {
    title: "Topics, not test papers",
    body: "Describe what came up. Copied questions and NDA material are removed.",
  },
  {
    title: "Your name is optional",
    body: "Post anonymously and only moderators will know it was you.",
  },
];

export default function SeniorsPage() {
  return (
    <section className="mx-auto my-auto grid w-full max-w-[74rem] items-center gap-12 px-4 pt-10 pb-20 md:pt-16 lg:grid-cols-2 lg:gap-16">
      <title>For seniors | AlumLens</title>
      <div>
        <PageHeading title="Already been through it? Help the next batch">
          <p>
            You remember what you wish you'd known. Write it down once, and every junior aiming for
            that company can use it.
          </p>
        </PageHeading>
        <ArrowLink to={comingSoon("add-experience")} className="mt-8">
          Add an experience
        </ArrowLink>
      </div>
      <dl className="divide-y divide-border">
        {promises.map((promise) => (
          <div key={promise.title} className="py-6 first:pt-0 last:pb-0">
            <dt className="text-lg font-semibold">{promise.title}</dt>
            <dd className="mt-1.5 text-muted-foreground">{promise.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
