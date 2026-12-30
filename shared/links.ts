import type { Route } from "next";

const problemPath = (slug: string) =>
  `/problems/${encodeURIComponent(slug)}` as Route;

export const links = {
  problem: problemPath,
  solveProblem: (slug: string) => `${problemPath(slug)}/solve` as Route,
  profile: (username: string) =>
    `/profile/${encodeURIComponent(username)}` as Route,
  afterLogin: "/problems",
  logIn: "/auth/login",
  signUp: "/auth/login?screen_hint=signup",
  logOut: "/auth/logout",
  discord: "https://discord.gg/3mW6Y9N5xZ",
  github: "https://github.com/Stack-Duel",
  linkedin: "https://www.linkedin.com/company/146758046/",
} as const;
