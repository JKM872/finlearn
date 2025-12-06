import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FinLearn - Nauka Finansów",
    short_name: "FinLearn",
    description: "Aplikacja do nauki finansów, bankowości i rachunkowości dla studentów",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a1a",
    theme_color: "#6366f1",
    orientation: "portrait",
    categories: ["education", "finance"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    screenshots: [
      {
        src: "/screenshot-wide.png",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
      },
      {
        src: "/screenshot-narrow.png",
        sizes: "720x1280",
        type: "image/png",
        form_factor: "narrow",
      },
    ],
  };
}
