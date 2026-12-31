import type { SiteImage } from "~/content/images";

// How wide each kind of picture appears, so the browser can pick a file.
const sizes = {
  page: "(min-width: 1160px) 1120px, calc(100vw - 40px)",
  list: "(min-width: 1160px) 950px, calc(100vw - 40px)",
  feature: "(min-width: 1160px) 610px, (min-width: 601px) 56vw, calc(100vw - 40px)",
  third: "(min-width: 1160px) 350px, (min-width: 601px) 31vw, calc(100vw - 40px)",
  tile: "(min-width: 1160px) 350px, (min-width: 601px) 31vw, 46vw",
  character: "(min-width: 601px) 430px, 78vw",
  peek: "(min-width: 1270px) 330px, (min-width: 885px) 26vw, 230px",
};

// "first" marks the main picture near the top of a page: it loads right away.
// Every other picture waits until it is close to the screen.
export function Photo({
  image,
  alt,
  size,
  first = false,
  className = "",
}: {
  image: SiteImage;
  alt: string;
  size: keyof typeof sizes;
  first?: boolean;
  className?: string;
}) {
  return (
    <img
      sizes={image.srcSet ? sizes[size] : undefined}
      srcSet={image.srcSet}
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : "auto"}
      className={`w-full ${className}`}
    />
  );
}
