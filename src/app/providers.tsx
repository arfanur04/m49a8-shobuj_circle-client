"use client";

import { Toast } from "@heroui/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
	return (
		<ThemeProvider
			attribute="class"
			defaultTheme="light"
			enableSystem
		>
			{children}
			<Toast.Provider placement="top end" />
		</ThemeProvider>
	);
}
