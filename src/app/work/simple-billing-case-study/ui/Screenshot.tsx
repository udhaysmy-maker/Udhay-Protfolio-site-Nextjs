"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";

export default function Screenshot({
  src,
  alt,
  caption,
  aspect = "9/20",
  maxWidth = 300,
  priority = false,
}: {
  src?: string;
  alt: string;
  caption?: string;
  aspect?: string;
  maxWidth?: number;
  priority?: boolean;
}) {
  return (
    <figure
      className="group relative mx-auto w-full overflow-hidden rounded-[2rem] glass p-2 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.18]"
      style={{ maxWidth }}
    >
      <div className="relative w-full overflow-hidden rounded-[1.5rem] bg-black/40" style={{ aspectRatio: aspect }}>
        {src ? (
          <>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 60vw, 300px"
              className="object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              loading={priority ? undefined : "lazy"}
              priority={priority}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div
              className="pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-700 group-hover:opacity-60"
              style={{ background: "radial-gradient(closest-side, rgba(79,70,229,0.28), transparent 60%)" }}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/[0.02] px-6 text-center">
            <ImageOff size={20} strokeWidth={1.5} className="text-zinc-600" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Screenshot
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="px-2 py-3 text-center text-[13px] font-medium text-zinc-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
