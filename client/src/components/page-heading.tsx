type PageHeadingProps = {
  title: string;
  children: React.ReactNode;
};

export default function PageHeading({ title, children }: PageHeadingProps) {
  return (
    <>
      <h1 className="max-w-3xl text-4xl font-medium tracking-tight text-balance md:text-6xl">
        {title}
      </h1>
      <div className="mt-5 max-w-prose space-y-4 text-pretty text-muted-foreground md:text-lg">
        {children}
      </div>
    </>
  );
}
