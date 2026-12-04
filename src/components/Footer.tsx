import Link from "next/link";
import {
	FaFacebookF,
	FaInstagram,
	FaLinkedinIn,
	FaXTwitter,
} from "react-icons/fa6";
import Logo from "./Logo";

const socials = [
	{ label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
	{ label: "X", href: "https://x.com", Icon: FaXTwitter },
	{ label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
	{ label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
];

export default function Footer() {
	return (
		<footer className="mt-20 rounded-t-[2.5rem] border-t border-accent/20 bg-accent/10">
			<footer className="w-11/12 mx-auto max-w-7xl">
				<div className="grid gap-8 py-12 container-page md:grid-cols-3">
					<div className="space-y-3">
						<Logo />
						<p className="leading-relaxed">
							Neighbours organising cleanups, plantations and donation drives,
							one weekend at a time.
						</p>
					</div>
					<nav className="flex flex-col gap-2">
						<h2 className="font-semibold">Explore</h2>
						<Link href="/events">Upcoming Events</Link>
						<Link href="/create-event">Create Event</Link>
						<Link href="/joined-events">Joined Events</Link>
					</nav>
					<div className="space-y-3">
						<h2 className="font-semibold">Stay in touch</h2>
						<p>Mirpur, Dhaka, Bangladesh</p>
						<div className="flex gap-3">
							{socials.map(({ label, href, Icon }) => (
								<a
									key={label}
									href={href}
									aria-label={label}
									target="_blank"
									rel="noreferrer"
									className="p-3 transition rounded-full bg-accent text-accent-foreground hover:-translate-y-1"
								>
									<Icon />
								</a>
							))}
						</div>
					</div>
				</div>
				<p className="py-4 text-sm text-center border-t border-accent/20">
					© {new Date().getFullYear()} Shobuj Circle. All rights reserved.
				</p>
			</footer>
		</footer>
	);
}
