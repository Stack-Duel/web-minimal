import type { Schemas } from "@/shared/api/client";

export const dylan: Schemas["MyUserProfile"] = {
  username: "dylan",
  bio: "Likes graphs",
  imageUrl: "https://example.com/dylan.png",
  isPrivate: false,
  createdAt: "2026-01-15T12:00:00Z",
  usernameChangeableAt: null,
  isSetupComplete: true,
};

export const python = { slug: "python", name: "Python" };
export const java = { slug: "java", name: "Java" };
export const rust = { slug: "rust", name: "Rust" };
export const allLanguages = [
  { ...java, versions: ["27", "25", "21"] },
  { ...python, versions: ["3.15", "3.14"] },
  { ...rust, versions: ["1.100"] },
];
