import { useEffect, useRef } from "react";
import type { SiteImage } from "~/content/images";
import { whenQuiet } from "~/lib/when-quiet";
import { Photo } from "./Photo";

// The character peeking over the bottom edge of its section. The server sends a
// still picture; once the page is quiet, a live 3D version replaces it and
// waves. If anything stops that, the still stays.
export function WavingCharacter({ image, alt }: { image: SiteImage; alt: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const leaving = new AbortController();
    whenQuiet(async () => {
      try {
        const { bringToLife } = await import("~/character/stage");
        if (box.current) await bringToLife(box.current, leaving.signal);
      } catch {
        // No WebGL, or the download failed. The still picture is enough.
      }
    }, leaving.signal);
    return () => leaving.abort();
  }, []);

  return (
    <div
      ref={box}
      className="group peek relative mx-auto mt-[clamp(1.5rem,2.4vw,2rem)] aspect-[2.35] w-[clamp(230px,26vw,330px)] overflow-hidden"
    >
      <Photo image={image} alt={alt} size="peek" first className="group-data-live:opacity-0" />
    </div>
  );
}
