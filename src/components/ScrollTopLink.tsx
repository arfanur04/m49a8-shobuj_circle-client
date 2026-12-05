"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

function scrollToTop() {
	window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function ScrollTopLink(props: ComponentProps<typeof Link>) {
	return (
		<Link
			{...props}
			onClick={() => {
				if (window.location.pathname === "/") scrollToTop();
			}}
		/>
	);
}
