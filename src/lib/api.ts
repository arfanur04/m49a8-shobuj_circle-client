import { authClient } from "./auth-client";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export async function api<T>(
	path: string,
	options: { method?: string; body?: unknown; auth?: boolean } = {},
): Promise<T> {
	const headers: Record<string, string> = {};
	if (options.body) headers["Content-Type"] = "application/json";
	if (options.auth) {
		const { data } = await authClient.token();
		if (!data?.token) throw new Error("Please log in to continue.");
		headers.Authorization = `Bearer ${data.token}`;
	}
	const res = await fetch(`${BASE}/api${path}`, {
		method: options.method ?? "GET",
		headers,
		body: options.body ? JSON.stringify(options.body) : undefined,
		cache: "no-store",
	});
	const json = await res.json().catch(() => null);
	if (!res.ok)
		throw new Error(json?.message ?? "Request failed. Please try again.");
	return json as T;
}
