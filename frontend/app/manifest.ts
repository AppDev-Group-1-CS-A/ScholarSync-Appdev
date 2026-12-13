import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ScholarSync — AI Study Companion",
    short_name: "ScholarSync",
    description:
      "Transform your textbooks and PDFs into interactive AI study workspaces, flashcards, quizzes, and voice tutors.",
    start_url: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#f8f4e9",
    theme_color: "#663820",
    categories: ["education", "productivity", "books"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
