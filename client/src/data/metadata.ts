import type { Metadata } from "next";

export function publicMetadata(
  title: string,
  description: string,
  socialTitle: string,
  socialDescription: string,
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      type: "website",
      images: ["/assets/outros/movimente-se-og.jpg"],
    },
  };
}
