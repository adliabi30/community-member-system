import { NextResponse } from "next/server";
import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
      memberId?: string | null;
    };
  }

  interface User {
    id: string;
    role: string;
    memberId?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    memberId?: string | null;
  }
}

export function normalizeWhatsapp(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("62")) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

export function isStaffRole(role?: string | null): boolean {
  return role === "ADMIN" || role === "STAFF";
}

export const authOptions: NextAuthOptions = {
  secret:
    process.env.NEXTAUTH_SECRET ??
    (process.env.NODE_ENV === "production"
      ? undefined
      : "tifid-local-development-secret-key"),
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7,
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "TIFID Credentials",
      credentials: {
        mode: { label: "Mode", type: "text" },
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        nama: { label: "Nama Lengkap", type: "text" },
        whatsapp: { label: "WhatsApp", type: "tel" },
      },
      async authorize(credentials) {
        if (!credentials) return null;

        const mode = credentials.mode === "member" ? "member" : "admin";

        if (mode === "member") {
          const nama = credentials.nama?.trim();
          const whatsapp = normalizeWhatsapp(credentials.whatsapp ?? "");
          if (!nama || !whatsapp) return null;

          const member = await prisma.member.findFirst({
            where: {
              whatsapp,
              fullName: {
                equals: nama,
                mode: "insensitive",
              },
            },
          });

          if (!member || member.status === "INACTIVE") {
            return null;
          }

          return {
            id: member.userId ?? member.id,
            name: member.fullName,
            email: member.email ?? `${member.memberCode}@member.tifid.id`,
            role: "MEMBER",
            memberId: member.id,
          };
        }

        const email = credentials.email?.trim().toLowerCase();
        const password = credentials.password;
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({
          where: { email },
          include: { member: { select: { id: true } } },
        });

        if (!user) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          memberId: user.member?.id ?? null,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.memberId = user.memberId ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.memberId = token.memberId ?? null;
      }
      return session;
    },
  },
};

export function getServerAuthSession() {
  return getServerSession(authOptions);
}

export async function requireStaffSession() {
  const session = await getServerAuthSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Silakan login terlebih dahulu." },
        { status: 401 },
      ),
    };
  }
  if (!isStaffRole(session.user.role)) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Akses ditolak. Khusus pengurus atau admin." },
        { status: 403 },
      ),
    };
  }
  return { session, errorResponse: null };
}
