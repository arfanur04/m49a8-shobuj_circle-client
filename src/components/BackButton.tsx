"use client";

import { Button } from "@heroui/react";
import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
	const router = useRouter();
	const pathname = usePathname();

	// Nothing to go back to on the home page
	if (pathname === "/") return null;

	function goBack() {
		if (window.history.length > 1) router.back();
		else router.push("/");
	}

	return (
		<div className="flex gap-2 mt-4">
			<Button
				variant="tertiary"
				onPress={goBack}
			>
				← Go back
			</Button>
			<Button
				variant="tertiary"
				onPress={() => router.push("/")}
			>
				Back to home
			</Button>
		</div>
	);
}
