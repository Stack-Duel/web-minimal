import type { Route } from "next";

const pages = {
  home: "/",
  problems: "/problems",
  welcome: "/welcome",
  afterLogin: "/problems",
} as const satisfies Record<string, Route>;

export const links = {
  ...pages,
  logIn: "/auth/login",
  signUp: "/auth/login?screen_hint=signup",
  logOut: "/auth/logout",
  discord: "https://discord.gg/3mW6Y9N5xZ",
  github: "https://github.com/Stack-Duel",
  linkedin: "https://www.linkedin.com/company/146758046/",
} as const;
