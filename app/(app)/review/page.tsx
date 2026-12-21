import type { Metadata } from "next";

import { ReviewPage } from "@/components/review/review-page";

export const metadata: Metadata = {
  title: "Review",
  description: "A short daily review of what you've learned. Produce the answer, then see it.",
};

// Public like Daily: signed out, the page asks you to sign in. The session itself is yours.
export default function Review() {
  return <ReviewPage />;
}
