import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017");
const db = client.db(process.env.DB_NAME || "bechedaw");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [process.env.BETTER_AUTH_URL, process.env.NEXT_PUBLIC_APP_URL].filter(Boolean),
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  ...(process.env.GOOGLE_CLIENT_ID && {
    socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } },
  }),
  // The "users" collection from the assignment's data design (profile image = BetterAuth's `image` field)
  user: {
    modelName: "users",
    additionalFields: {
      role: { type: "string", defaultValue: "user", input: true },
      sellerStatus: { type: "string", required: false, input: false },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      isBanned: { type: "boolean", defaultValue: false, input: false },
    },
  },
  plugins: [jwt()], // exposes /api/auth/token and /api/auth/jwks (verified by the Express API)
  databaseHooks: {
    user: {
      create: {
        // Never trust the client's role: only "user" or "seller (pending)" can be self-assigned. Admin is seeded.
        before: async (user) => {
          const wantsSell = user.role === "seller";
          return { data: { ...user, role: wantsSell ? "seller" : "user", sellerStatus: wantsSell ? "pending" : undefined, isBanned: false } };
        },
        after: async (user) => {
          if (user.role !== "seller") return;
          await db.collection("sellerApplications").insertOne({
            userId: new ObjectId(user.id), businessName: user.businessName || "", businessDescription: user.businessDescription || "",
            nidOrDocument: null, status: "pending", source: "register", reviewedBy: null, reviewedAt: null, createdAt: new Date(),
          });
        },
      },
    },
  },
});
