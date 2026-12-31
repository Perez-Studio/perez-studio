import type { SiteImage } from "~/content/images";
import { Photo } from "./Photo";

// The character standing on the bottom edge of a PageIntro.
export function CharacterPicture({ image, alt }: { image: SiteImage; alt: string }) {
  return (
    <div className="rise tablet:w-[min(100%,430px)] w-[min(78%,300px)] justify-self-center">
      <Photo image={image} alt={alt} size="character" first />
    </div>
  );
}
