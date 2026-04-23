// @ts-nocheck
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authConfig = {
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const users = getUsers();
        const user = users.find(u => u.email === credentials.email);
        if (!user || user.password !== credentials.password) return null;
        return {
          id: user.id,
          email: user.email,
          username: user.username,
          displayName: user.displayName,
          avatar: user.avatar,
          emailVerified: user.emailVerified,
        };
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) token.sub = user.id;
      return token;
    },
  },
  pages: { signIn: "/auth/login" },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET || "dev-secret-key",
};

export const { handlers, signIn, signOut, auth } = NextAuth(authConfig);

function getUsers() {
  return [
    {
      id: "1",
      email: "demo@uiforge.dev",
      username: "demo",
      displayName: "Demo User",
      password: "demo123",
      avatar: null,
      emailVerified: true,
      createdAt: new Date(),
    },
  ];
}