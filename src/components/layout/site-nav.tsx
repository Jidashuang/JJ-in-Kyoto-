import { cn } from "@/lib/utils";

export const navLinks = [
  { href: "/neighborhoods", ja: "街", label: "Neighborhoods" },
  { href: "/features", ja: "特集", label: "Stories" },
  { href: "/places", ja: "索引", label: "Index" },
  { href: "/map", ja: "散歩", label: "Walks" },
  { href: "/about", ja: "後記", label: "About" },
];

export const ISSUE_JA = "第一号 · 二〇二六年 秋";
export const ISSUE_EN = "Issue 01 — Autumn 2026";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="hanko h-8 w-8 text-[0.95rem]" aria-hidden="true">
        選
      </span>
      <span className="font-serif text-[1.6rem] font-medium leading-none tracking-[-0.01em]">
        Kyoto <em className="font-normal italic">by</em> JJ
      </span>
    </span>
  );
}
