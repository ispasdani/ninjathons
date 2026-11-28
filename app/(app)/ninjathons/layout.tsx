import { notFound } from "next/navigation";

import { features } from "@/lib/features";

// Ninjathon events are hidden until they open (lib/features.ts): every public
// event page answers 404. The admin pages under /admin/ninjathons stay.
export default function NinjathonsLayout({ children }: LayoutProps<"/ninjathons">) {
  if (!features.ninjathonEvents) notFound();
  return children;
}
