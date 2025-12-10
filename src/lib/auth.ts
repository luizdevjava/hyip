import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        sponsorId: { label: "Sponsor ID", type: "text" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await db.user.findUnique({
          where: {
            email: credentials.email as string
          }
        })

        if (!user) {
          // Create new user if sponsor ID is provided
          if (credentials.sponsorId) {
            const sponsor = await db.user.findUnique({
              where: { id: credentials.sponsorId as string }
            })

            if (sponsor) {
              const hashedPassword = await bcrypt.hash(credentials.password as string, 10)
              
              const newUser = await db.user.create({
                data: {
                  email: credentials.email as string,
                  password: hashedPassword,
                  sponsorId: credentials.sponsorId as string,
                }
              })

              return {
                id: newUser.id,
                email: newUser.email,
                name: newUser.name,
                role: newUser.role
              }
            }
          }
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        )

        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    }
  },
  pages: {
    signIn: "/auth/signin",
    signUp: "/auth/signup"
  }
})