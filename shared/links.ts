export const links = {
  home: "/",
  problems: "/problems",
  problem: (slug: string) => `/problems/${encodeURIComponent(slug)}`,
  logIn: "/auth/login",
  signUp: "/auth/login?screen_hint=signup",
  logOut: "/auth/logout",
  discord: "https://discord.gg/3mW6Y9N5xZ",
  github: "https://github.com/Stack-Duel",
  linkedin: "https://www.linkedin.com/company/146758046/",
} as const;
