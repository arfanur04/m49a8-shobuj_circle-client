"use client";
import { Button } from "@heroui/react";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa6";

export default function ThemeToggle() {
	const { resolvedTheme, setTheme } = useTheme();
	return (
		<Button
			isIconOnly
			variant="ghost"
			aria-label="Toggle theme"
			onPress={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
		>
			<FaMoon className="dark:hidden" />
			<FaSun className="hidden dark:block" />
		</Button>
	);
}
