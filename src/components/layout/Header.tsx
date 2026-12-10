"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, startTransition } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import { ISSUE_EN, ISSUE_JA, Wordmark, navLinks } from "@/components/layout/site-nav";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    startTransition(() => {
      setMobileOpen(false);
    });
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-double border-foreground bg-background/95 backdrop-blur-sm">
      <Container>
        <div className="hidden items-center justify-between border-b border-border py-1.5 font-sans text-[0.7rem] tracking-[0.12em] text-muted-foreground md:flex">
          <span>{ISSUE_JA}</span>
          <span className="uppercase">A personal guide to Kyoto&apos;s quieter rooms</span>
          <span className="uppercase">{ISSUE_EN}</span>
        </div>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-foreground transition-colors hover:text-bengara"
            aria-label="Kyoto by JJ — home"
          >
            <Wordmark />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {navLinks.map(({ href, ja, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "py-2 font-sans text-[0.9rem] tracking-[0.03em] transition-colors",
                    active
                      ? "text-bengara"
                      : "text-foreground hover:text-bengara",
                  )}
                >
                  <span className="mr-1.5 font-mincho">{ja}</span>
                  {label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center text-foreground transition-colors hover:text-bengara lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <Container>
            <nav aria-label="Mobile navigation" className="flex flex-col py-2">
              {navLinks.map(({ href, ja, label }) => {
                const active = pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-baseline gap-4 border-b border-border py-3.5 font-sans text-[1rem] last:border-b-0",
                      active ? "text-bengara" : "text-foreground",
                    )}
                  >
                    <span className="w-10 font-mincho text-[1.1rem]">{ja}</span>
                    {label}
                  </Link>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
