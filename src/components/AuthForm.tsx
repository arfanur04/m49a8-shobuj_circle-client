"use client";
import { Button, Card } from "@heroui/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { isHttpUrl } from "@/lib/events";
import { failure, success } from "@/lib/toast";
import Field from "./Field";

type Fields = { name: string; email: string; image: string; password: string };

function passwordError(p: string) {
	if (p.length < 6) return "Password must be at least 6 characters.";
	if (!/[A-Z]/.test(p)) return "Password needs an uppercase letter.";
	if (!/[a-z]/.test(p)) return "Password needs a lowercase letter.";
	return "";
}

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
	const register = mode === "register";
	const requested = useSearchParams().get("next") ?? "/";
	// Only allow paths inside this site
	const next = /^\/(?![\/\\])/.test(requested) ? requested : "/";
	const [values, setValues] = useState<Fields>({
		name: "",
		email: "",
		image: "",
		password: "",
	});
	const [errors, setErrors] = useState<Partial<Fields>>({});
	const [show, setShow] = useState(false);
	const [busy, setBusy] = useState(false);

	const field = (key: keyof Fields) => ({
		value: values[key],
		onChange: (v: string) => setValues((old) => ({ ...old, [key]: v })),
		error: errors[key],
	});

	async function submit(e: React.FormEvent) {
		e.preventDefault();
		const found: Partial<Fields> = {};
		if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
			found.email = "Enter a valid email address.";
		if (register) {
			if (values.name.trim().length < 2) found.name = "Enter your name.";
			if (!isHttpUrl(values.image.trim()))
				found.image = "Enter a valid photo URL.";
			if (passwordError(values.password))
				found.password = passwordError(values.password);
		} else if (!values.password) found.password = "Enter your password.";
		setErrors(found);
		const first = Object.values(found)[0];
		if (first) return failure(first);

		setBusy(true);
		const email = values.email.trim();
		const { error } = register
			? await authClient.signUp.email({
					email,
					password: values.password,
					name: values.name.trim(),
					image: values.image.trim(),
				})
			: await authClient.signIn.email({ email, password: values.password });
		if (error) {
			setBusy(false);
			return failure(error.message ?? "Authentication failed.");
		}
		success(register ? "Welcome to Shobuj Circle!" : "Logged in successfully.");
		// Brief pause so the toast is seen, then a full load picks up the new cookie
		setTimeout(() => window.location.assign(next), 1200);
	}

	async function google() {
		const marker = `${next}${next.includes("?") ? "&" : "?"}welcome=1`;
		const { error } = await authClient.signIn.social({
			provider: "google",
			callbackURL: marker,
			errorCallbackURL: "/login",
		});
		if (error) failure(error.message ?? "Google login failed.");
	}

	return (
		<section className="container-page py-12">
			<Card className="mx-auto max-w-md">
				<Card.Content className="flex flex-col gap-4 p-4">
					<h1 className="heading text-center">
						{register ? "Join the circle" : "Welcome back"}
					</h1>
					<form
						noValidate
						onSubmit={submit}
						className="flex flex-col gap-4"
					>
						{register && (
							<Field
								label="Name"
								{...field("name")}
							/>
						)}
						<Field
							label="Email"
							type="email"
							{...field("email")}
						/>
						{register && (
							<Field
								label="Photo URL"
								type="url"
								{...field("image")}
							/>
						)}
						<Field
							label="Password"
							type={show ? "text" : "password"}
							{...field("password")}
						/>
						<button
							type="button"
							className="flex items-center gap-2 self-end text-sm"
							onClick={() => setShow(!show)}
						>
							{show ? <FaEyeSlash /> : <FaEye />}{" "}
							{show ? "Hide password" : "Show password"}
						</button>
						<Button
							type="submit"
							variant="primary"
							fullWidth
							isPending={busy}
						>
							{busy ? "Please wait..." : register ? "Register" : "Login"}
						</Button>
					</form>
					<Button
						variant="outline"
						fullWidth
						onPress={google}
					>
						<FaGoogle /> Continue with Google
					</Button>
					<p className="text-center text-sm">
						{register ? "Already have an account? " : "New here? "}
						<Link
							className="font-semibold text-accent underline"
							href={`${register ? "/login" : "/register"}?next=${encodeURIComponent(next)}`}
						>
							{register ? "Login" : "Register"}
						</Link>
					</p>
				</Card.Content>
			</Card>
		</section>
	);
}
