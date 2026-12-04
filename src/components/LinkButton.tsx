import Link from "next/link";

const variants = {
	solid: "bg-accent text-accent-foreground",
	soft: "bg-accent/15 text-accent",
	outline: "border border-white text-white",
	inverse: "bg-white text-[#14452f]",
};

type Props = {
	href: string;
	children: React.ReactNode;
	variant?: keyof typeof variants;
	className?: string;
};

/** The same pill style as the app's buttons, for navigation. */
export default function LinkButton({
	href,
	children,
	variant = "solid",
	className = "",
}: Props) {
	return (
		<Link
			href={href}
			className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition hover:opacity-90 ${variants[variant]} ${className}`}
		>
			{children}
		</Link>
	);
}
