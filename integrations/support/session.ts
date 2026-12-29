type User = { sub: string; nickname: string };

export const session: { user: User | null } = { user: null };

export function signIn() {
  session.user = { sub: "auth0|tester", nickname: "tester" };
}

export function signOut() {
  session.user = null;
}
