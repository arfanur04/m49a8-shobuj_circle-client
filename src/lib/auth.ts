import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL as string);
const db = client.db("m49a8-shobuj_circle");

export const auth = betterAuth({
	emailAndPassword: {
		enabled: true,
		minPasswordLength: 6,
	},
	baseURL: process.env.BETTER_AUTH_URL as string,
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
		"http://localhost:3000",
		"http://localhost:5000",
		"http://localhost:8000",
		"https://m49a8-shobuj-circle-client.vercel.app/",
		"https://m49a8-shobuj-circle-server.vercel.app/",
		"https://*.vercel.app",
	],
	// hooks: {
	// 	before: createAuthMiddleware(async (ctx) => {
	// 		if (ctx.path !== "/sign-up/email") return;
	// 		const password = String(ctx.body?.password ?? "");
	// 		if (
	// 			!/[A-Z]/.test(password) ||
	// 			!/[a-z]/.test(password) ||
	// 			password.length < 6
	// 		) {
	// 			throw new APIError("BAD_REQUEST", {
	// 				message:
	// 					"Password needs 6+ characters with uppercase and lowercase letters.",
	// 			});
	// 		}
	// 	}),
	// },
	plugins: [jwt()],

	session: {
		cookieCache: {
			enabled: true,
			strategy: "jwt",
			maxAge: 7 * 24 * 60 * 60, // 7 days
		},
	},
});
