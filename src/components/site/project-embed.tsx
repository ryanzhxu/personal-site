"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Click-to-load live embed.
 *
 * The iframe is created only once the visitor asks for it. Eager-loading a
 * third-party app in every project card would pull a full second application
 * into the initial page load, and would do it whether or not anyone ever looks
 * at that card.
 */
export function ProjectEmbed({
  name,
  url,
  image,
}: {
  name: string;
  url: string;
  image?: string;
}) {
  const [live, setLive] = useState(false);

  if (live) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-hairline bg-black/30">
        <iframe
          src={url}
          title={`${name} — live demo`}
          loading="lazy"
          className="h-full w-full"
          // The embedded app is Ryan's own deployment, but it is still a
          // separate origin: sandbox it to scripting and same-origin only.
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLive(true)}
      data-cursor-hover
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-hairline bg-black/20 text-left"
      aria-label={`Load the live ${name} demo in place`}
    >
      {image ? (
        <Image
          src={image}
          alt=""
          width={1512}
          height={805}
          className="h-full w-full object-cover object-top opacity-60 transition-opacity group-hover:opacity-80"
        />
      ) : null}

      <span className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-mono text-xs text-[#0b0b0c]">
          Try it live
        </span>
      </span>
    </button>
  );
}
