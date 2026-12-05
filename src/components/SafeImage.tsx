"use client";
import Image from "next/image";
import { useState } from "react";

/** Plain img so any user-supplied URL works; falls back if the link is broken. */
export default function SafeImage({
	src,
	alt,
	className,
}: {
	src: string;
	alt: string;
	className?: string;
}) {
	const [broken, setBroken] = useState("");
	return (
		<Image
			src={broken === src ? "/gallery/plantation.svg" : src}
			alt={alt}
			className={className}
			onError={() => setBroken(src)}
			width={500}
			height={500}
			loading="eager"
		/>
	);
}
