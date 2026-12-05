import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL as string);
const db = client.db("m49a8-shobuj_circle");

export const auth = betterAuth({
	emailAndPassword: {
		enabled: true,
	},
	baseURL: process.env.BETTER_AUTH_URL,
	socialProviders: {
		google: {
			clientId: process.env.BETTER_AUTH_GOOGLE_CLIENT_ID as string,
			clientSecret: process.env.BETTER_AUTH_GOOGLE_SECRET as string,
		},
		github: {
			clientId: process.env.BETTER_AUTH_GITHUB_CLIENT_ID as string,
			clientSecret: process.env.BETTER_AUTH_GITHUB_SECRET as string,
		},
	},
	database: mongodbAdapter(db, {
		client,
	}),
	trustedOrigins: [
		"http://localhost:5000",
		"http://localhost:3000",
		"http://localhost:8000",
		"https://*.vercel.app",
	],
	plugins: [jwt()],

	session: {
		cookieCache: {
			enabled: true,
			strategy: "jwt",
			maxAge: 7 * 24 * 60 * 60, // 7 days
		},
	},
});
