import ArrowLink from "@/components/ui/arrow-link";

type MessagePageProps = {
  title: React.ReactNode;
  description: string;
};

/** A full page with one message and a way back home. */
export default function MessagePage({ title, description }: MessagePageProps) {
  return (
    <section className="relative isolate flex flex-1 items-center justify-center px-4 py-20 before:absolute before:inset-x-0 before:inset-y-16 before:-z-10 before:rounded-full before:bg-linear-to-r before:from-neutral-200 before:via-white before:to-orange-200 before:blur-3xl">
      <div className="flex max-w-3xl flex-col items-center text-center">
        <h1 className="text-5xl leading-[1.08] font-medium tracking-tight text-balance md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-muted-foreground md:text-lg">{description}</p>
        <ArrowLink to="/" className="mt-9">
          Back to home
        </ArrowLink>
      </div>
    </section>
  );
}
