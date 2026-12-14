/**
 * Features the site links to that aren't built yet.
 * When one ships, point its links at the real route and delete it here.
 */
export const upcomingFeatures = {
  "sign-up": {
    title: "Sign up",
    description:
      "Students will sign up with their college Google account. Alumni will sign up with their name, graduation year and LinkedIn.",
  },
  companies: {
    title: "Company pages",
    description:
      "Each company gets a page with its usual rounds, the topics it tests most, and the experiences behind those numbers.",
  },
  "gap-report": {
    title: "Gap reports",
    description:
      "Upload your resume, pick up to five companies, and see which of the topics they test you still need to cover.",
  },
  leaderboard: {
    title: "Leaderboard",
    description:
      "Rankings will update daily from your linked coding profiles, with a live SGSITS board during contests.",
  },
  "add-experience": {
    title: "Adding an experience",
    description:
      "Verified seniors will be able to log a finished interview process, with their name or anonymously.",
  },
  privacy: {
    title: "Privacy policy",
    description:
      "We'll publish the full policy before anyone can create an account or upload a resume.",
  },
  contact: {
    title: "Contact",
    description: "We're setting up a way for you to reach the team.",
  },
} as const;

export type FeatureSlug = keyof typeof upcomingFeatures;

export const comingSoon = (slug: FeatureSlug) => `/coming-soon/${slug}`;

export function findFeature(slug: string | undefined) {
  return slug && Object.hasOwn(upcomingFeatures, slug)
    ? upcomingFeatures[slug as FeatureSlug]
    : undefined;
}
