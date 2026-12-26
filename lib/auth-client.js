"use client";
import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        role: { type: "string" }, sellerStatus: { type: "string" }, phone: { type: "string" }, address: { type: "string" },
        businessName: { type: "string" }, businessDescription: { type: "string" }, isBanned: { type: "boolean" },
      },
    }),
  ],
});
export const { useSession, signIn, signUp, signOut } = authClient;
