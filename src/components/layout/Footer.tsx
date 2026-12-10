import Link from "next/link";
import { Container } from "./Container";
import { ISSUE_JA, Wordmark, navLinks } from "./site-nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-[3px] border-double border-foreground bg-background">
      <Container>
        <div className="flex flex-col gap-10 py-14 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex max-w-sm flex-col gap-4">
            <Link href="/" className="text-foreground transition-colors hover:text-bengara">
              <Wordmark />
            </Link>
            <p className="font-sans text-[0.94rem] leading-[1.75] text-muted-foreground">
              A calm, selective guide to Kyoto — coffee, books, old shops, and
              quiet rooms. Edited by hand, one visit at a time.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-1 sm:items-end">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1.5 font-sans text-[0.94rem] text-foreground transition-colors hover:text-bengara"
              >
                <span className="mr-2 font-mincho text-muted-foreground">{link.ja}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 font-sans text-[0.78rem] tracking-[0.04em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            {ISSUE_JA} — &copy; {year} Kyoto by JJ
          </p>
          <p>Details change. Please check hours before you go.</p>
        </div>
      </Container>
    </footer>
  );
}
