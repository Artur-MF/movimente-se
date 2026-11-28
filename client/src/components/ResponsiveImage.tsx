type ImageFile = {
  file: string;
  width: number;
  height: number;
};

export type ProjectImage = ImageFile & { alt: string };

export function ResponsiveImage({
  image, sizes = "100vw", className, priority = false,
}: {
  image: ProjectImage;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const src = `/assets/optimized/Projetos/${image.file}.webp`;
  const srcSet = [480, 800, 1200]
    .filter((width) => width < image.width)
    .map((width) => `/assets/optimized/responsive/${width}/${image.file}.webp ${width}w`)
    .concat(`${src} ${image.width}w`)
    .join(", ");

  return (
    <img className={className} src={src} srcSet={srcSet} sizes={sizes} alt={image.alt}
      width={image.width} height={image.height} loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined} />
  );
}
