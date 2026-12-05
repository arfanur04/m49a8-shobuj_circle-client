// import { createAuthClient } from "better-auth/react";
// export const authClient = createAuthClient({
// 	/** The base URL of the server (optional if you're using the same domain) */
// 	baseURL: "http://localhost:5000",
// });

// export const { signIn, signUp, signOut, updateUser, useSession } = createAuthClient();

import { jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
	plugins: [jwtClient()],
	// baseURL: "https://m49a8-shobuj-circle-server.vercel.app/",
});

export const { signIn, signUp, signOut, updateUser, useSession } =
	createAuthClient();
