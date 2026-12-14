import { betterAuth } from "better-auth";
import { pool } from "@/lib/db";

export const auth = betterAuth({
  database: pool,
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 12,
    maxPasswordLength: 128
  },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "editor", input: false },
      isActive: { type: "boolean", required: false, defaultValue: true, input: false }
    }
  },
  session: {
    expiresIn: 60 * 60 * 12,
    updateAge: 60 * 60,
    cookieCache: { enabled: true, maxAge: 5 * 60 }
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 8
  },
  advanced: {
    useSecureCookies: true,
    defaultCookieAttributes: {
      httpOnly: true,
      sameSite: "lax",
      secure: true
    }
  },
  trustedOrigins: ["https://wajir-west-campaign.vercel.app", "https://*.vercel.app", "http://localhost:3000"]
});
