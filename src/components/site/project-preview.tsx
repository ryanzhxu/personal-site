"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CLIP } from "@/lib/motion-constants";
import { useMotionPreference } from "@/components/motion/use-motion-preference";

/**
 * Project thumbnail that plays a short muted clip on hover, YouTube-style.
 *
 * The still is always rendered and is what search engines and print see. The
 * video element is only created once a hover has actually persisted, so a
 * pointer sweeping across the grid never triggers a row of downloads.
 *
 * Falls back to the still, permanently, when:
 *   - the project has no clip
 *   - the pointer is coarse (no hover state exists to preview from; tapping
 *     the card opens the real app instead, which is better than a preview)
 *   - the visitor asked for reduced motion
 */
export function ProjectPreview({
  name,
  image,
  clip,
}: {
  name: string;
  image?: string;
  clip?: string;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const preference = useMotionPreference();

  const canPreview =
    Boolean(clip) &&
    preference !== null &&
    preference.finePointer &&
    !preference.reduceMotion;

  useEffect(() => {
    if (!canPreview) return;
    const root = rootRef.current;
    if (!root) return;

    // Listen on the whole card, not on this box.
    //
    // A live project card lays a stretched link across itself — an anchor at
    // `absolute inset-0 z-10` — so that clicking anywhere opens the app. That
    // anchor sits ON TOP of this element, which means a real pointer never
    // enters this subtree and a handler bound here never fires. The anchor is
    // a descendant of the card, so binding to the card catches it.
    const card = root.closest("article") ?? root;

    const onEnter = () => {
      timer.current = setTimeout(() => {
        setArmed(true);
        videoRef.current
          ?.play()
          .then(() => setPlaying(true))
          .catch(() => {});
      }, CLIP.hoverIntentMs);
    };

    const onLeave = () => {
      if (timer.current) {
        clearTimeout(timer.current);
        timer.current = null;
      }
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      setPlaying(false);
    };

    // pointerenter/pointerleave do not bubble, but they do fire for the
    // element when the pointer moves into or out of any of its descendants —
    // which is precisely the behaviour wanted here.
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [canPreview]);

  return (
    <div
      ref={rootRef}
      // Fixed 16:9 so the still and the clip occupy exactly the same box.
      // Without it, swapping a 1.94:1 screenshot for a 16:9 video shifts the
      // card layout the moment a preview starts.
      className="relative aspect-video overflow-hidden rounded-lg border border-hairline bg-black/20"
    >
      {image ? (
        <Image
          src={image}
          alt={name}
          width={1456}
          height={750}
          className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
            playing ? "opacity-0" : "opacity-100"
          }`}
        />
      ) : null}

      {armed && clip ? (
        <video
          ref={videoRef}
          src={clip}
          // Muted is not a preference — browsers refuse to autoplay with sound.
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}
