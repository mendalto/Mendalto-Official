import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "mendalto",
    short_name: "mendalto",
    description: "The technical co-founder for non-tech founders.",
    start_url: "/",
    display: "browser",
    background_color: "#15203B",
    theme_color: "#15203B",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icons/app-icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icons/app-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
