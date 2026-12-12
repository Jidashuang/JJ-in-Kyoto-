import Link from "next/link";
import { PageTitle } from "@/components/guide/Guide";

export default function NotFound() {
  return (
    <div className="wrap page guide-not-found">
      <PageTitle label="404 / A wrong turn" title="This lane ends here."
        description="The page is missing, but the guide is still here. Pick a neighborhood or search for a place." />
      <div className="actions">
        <Link href="/places" className="button">Find a place</Link>
        <Link href="/neighborhoods" className="textlink">Browse neighborhoods →</Link>
        <Link href="/" className="textlink">Back to the guide →</Link>
      </div>
    </div>
  );
}
