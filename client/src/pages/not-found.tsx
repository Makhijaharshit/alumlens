import MessagePage from "@/components/message-page";

export default function NotFoundPage() {
  return (
    <>
      <title>Page not found | AlumLens</title>
      <MessagePage
        title="We can't find that page"
        description="The link may be wrong, or the page may have moved."
      />
    </>
  );
}
