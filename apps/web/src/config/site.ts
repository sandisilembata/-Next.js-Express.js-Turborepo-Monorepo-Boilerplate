import type { SiteConfig } from "@/types/site-config";
import { env } from "@/env";

const defaultSiteUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const siteConfig: SiteConfig = {
  name: "Dialpad — AI-Native Customer Contact Center",
  description:
    "Bring every customer conversation into focus with Dialpad's AI-native contact center: real-time insights, connected service, and more human support.",
  url: env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl,
  author: "Shariar Sultan Fahim",
  locale: "en",
  themeColor: "#315ce8",
  keywords: [
    "nextjs",
    "expressjs",
    "turborepo",
    "typescript",
    "tailwindcss",
    "prisma",
    "shadcn",
    "boilerplate",
    "starter"
  ],
  social: {
    twitter: "",
    github: "https://github.com/shariarSultanFahim",
    linkedin: "https://www.linkedin.com/in/shariarsultan"
  },
  ogImage: "/og.jpg"
} as const;
