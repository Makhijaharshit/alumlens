import { useParams } from "react-router";
import MessagePage from "@/components/message-page";
import { findFeature } from "@/lib/features";
import NotFoundPage from "@/pages/not-found";

export default function ComingSoonPage() {
  const feature = findFeature(useParams().feature);
  if (!feature) return <NotFoundPage />;

  return (
    <>
      <title>{`${feature.title}: coming soon | AlumLens`}</title>
      <MessagePage
        title={
          <>
            {feature.title}{" "}
            <span className="block font-serif font-normal italic">coming soon</span>
          </>
        }
        description={feature.description}
      />
    </>
  );
}
