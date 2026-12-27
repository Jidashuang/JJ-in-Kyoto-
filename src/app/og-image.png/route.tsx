import { siteDescription } from "@/lib/page-metadata";
import { socialCard } from "@/lib/social-card";

// The site-wide share card, drawn at build time. It replaces a static file
// that had been saved as an .ico, which share previews could not display.
export const dynamic = "force-static";

export async function GET() {
  return socialCard({
    label: "Coffee · Books · Old shops",
    title: "Kyoto, slowly.",
    description: siteDescription,
    photo: { src: "/images/field-notes/ginkakuji-rain.jpg", credit: "JJ" },
  });
}
