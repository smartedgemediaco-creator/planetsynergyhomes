import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Planet Synergy Homes",
    short_name: "Planet Synergy",
    description:
      "International Trade • Real Estate • Development. Building Opportunities. Creating Possibilities.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#071b3a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/planet-synergy-homes-logo.png",
        sizes: "1600x720",
        type: "image/png",
      },
    ],
  };
}
