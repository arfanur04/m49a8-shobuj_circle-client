import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Providers } from "./providers";
import Footer from "@/components/Footer";
import WelcomeToast from "@/components/WelcomeToast";
import BackButton from "@/components/BackButton";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Shobuj Circle | Community service events",
	description:
		"Create, join and track social service events in your neighbourhood.",
	icons: {
		icon: "/FaLeaf.svg",
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
			suppressHydrationWarning
			data-scroll-behavior="smooth"
		>
			<body className="flex flex-col min-h-full">
				<Providers>
					<Header />
					<WelcomeToast />
					<main className="flex-1 w-11/12 mx-auto max-w-7xl">
						<BackButton />
						{children}
					</main>
					<Footer />
				</Providers>
			</body>
		</html>
	);
}
