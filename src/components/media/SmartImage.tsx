"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  /** Eyebrow label shown above the title in the typographic fallback (typically the place's category). */
  fallbackLabel?: string;
  /** Title text for the fallback. Defaults to `alt` when not provided. */
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
};

const CJK = /[぀-ヿ㐀-鿿]/;

/**
 * Only JJ's own photographs — files under /public, referenced by a root path —
 * are rendered. Remote URLs in the data (shop websites, Instagram, Facebook
 * CDNs) are hotlinks we don't have rights to and that break without notice,
 * so they fall through to the typographic card instead.
 */
export const isOwnImage = (src: string | undefined) => !!src && src.trim().startsWith("/");

/**
 * Image slot with a typographic fallback: hatched paper, a red kicker, and the
 * name — set vertically in mincho when it is Japanese. Very small slots show
 * only the hatch.
 */
export function SmartImage({
  src,
  alt,
  fallbackLabel,
  fallbackTitle,
  className,
  imgClassName,
  fill = true,
  sizes,
  priority = false,
}: SmartImageProps) {
  const resolvedSrc = src?.trim() ?? "";
  const [failed, setFailed] = useState(false);
  const shouldRenderImage = isOwnImage(resolvedSrc) && !failed;

  const eyebrow = fallbackLabel?.trim();
  const title = (fallbackTitle?.trim() || alt?.trim() || "").trim();
  const vertical = CJK.test(title) && title.replace(/\s/g, "").length <= 10;

  return (
    <div className={cn("img-placeholder @container relative overflow-hidden", className)}>
      {shouldRenderImage && (
        <Image
          src={resolvedSrc}
          alt={alt}
          fill={fill}
          sizes={sizes}
          priority={priority}
          className={imgClassName}
          onError={() => setFailed(true)}
        />
      )}

      {!shouldRenderImage && (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 hidden items-center justify-center gap-5 px-6 py-6 text-center @[9rem]:flex"
        >
          {vertical ? (
            <>
              <span className="tategaki max-h-full font-mincho text-[clamp(1.4rem,9cqw,2.4rem)] font-bold leading-[1.15] tracking-[0.06em] text-foreground/85">
                {title}
              </span>
              {eyebrow && (
                <span className="tategaki font-sans text-[0.65rem] tracking-[0.25em] text-bengara uppercase">
                  {eyebrow}
                </span>
              )}
            </>
          ) : (
            <span className="flex flex-col items-center gap-3">
              {eyebrow && (
                <span className="font-sans text-[0.68rem] tracking-[0.18em] text-bengara uppercase">
                  {eyebrow}
                </span>
              )}
              <span aria-hidden="true" className="block h-px w-10 bg-foreground/40" />
              {title && (
                <span className="line-clamp-3 max-w-[16rem] font-serif text-[clamp(1.25rem,7cqw,1.75rem)] leading-[1.15] text-foreground/85">
                  {title}
                </span>
              )}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
