"use client";
import { Avatar, Button, Dropdown, Label, Skeleton } from "@heroui/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { failure, success } from "@/lib/toast";
import LinkButton from "./LinkButton";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

const links = [
	{ href: "/", label: "Home" },
	{ href: "/events", label: "Upcoming Events" },
];

const menu = [
	{ id: "/create-event", label: "Create Event" },
	{ id: "/manage-events", label: "Manage Events" },
	{ id: "/joined-events", label: "Joined Events" },
	{ id: "/profile", label: "My Profile" },
];

export default function Header() {
	const { data: session, isPending } = authClient.useSession();
	const [open, setOpen] = useState(false);
	const pathname = usePathname();
	const router = useRouter();
	const user = session?.user;

	// Close the mobile menu when the route changes (adjusted during render, no effect needed)
	const [lastPath, setLastPath] = useState(pathname);
	if (lastPath !== pathname) {
		setLastPath(pathname);
		setOpen(false);
	}

	async function logout() {
		const { error } = await authClient.signOut();
		if (error) return failure(error.message ?? "Logout failed.");
		success("You have logged out.");
		router.push("/");
		router.refresh();
	}

	const linkClass = (href: string) =>
		pathname === href ? "font-semibold text-accent" : "text-foreground";

	return (
		<nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/80 backdrop-blur-md">
			<div className="w-11/12 mx-auto max-w-7xl">
				<div className="flex items-center justify-between h-16 gap-2 mx-auto max-w-7xl">
					<div className="flex items-center gap-1">
						<button
							type="button"
							className="p-2 text-xl sm:hidden"
							aria-label={open ? "Close menu" : "Open menu"}
							aria-expanded={open}
							onClick={() => setOpen(!open)}
						>
							{open ? "✕" : "☰"}
						</button>
						<Logo />
					</div>

					<ul className="items-center hidden gap-8 sm:flex">
						{links.map((l) => (
							<li key={l.href}>
								<Link
									href={l.href}
									className={linkClass(l.href)}
								>
									{l.label}
								</Link>
							</li>
						))}
					</ul>

					<div className="flex items-center gap-2">
						<ThemeToggle />
						{isPending ? (
							<Skeleton className="w-10 h-10 rounded-full" />
						) : user ? (
							<>
								<div className="relative flex group">
									<Dropdown>
										<Dropdown.Trigger
											aria-label={`Account menu for ${user.name}`}
											className="rounded-full"
										>
											<Avatar
												size="sm"
												color="accent"
											>
												<Avatar
													size="sm"
													color="accent"
												>
													<Avatar.Image
														src={user.image ?? undefined}
														alt={user.name}
													/>
													<Avatar.Fallback>
														{user.name.slice(0, 2).toUpperCase()}
													</Avatar.Fallback>
												</Avatar>
											</Avatar>
										</Dropdown.Trigger>
										<Dropdown.Popover placement="bottom end">
											<Dropdown.Menu
												onAction={(key) => router.push(String(key))}
											>
												{menu.map((item) => (
													<Dropdown.Item
														key={item.id}
														id={item.id}
														textValue={item.label}
													>
														<Label>{item.label}</Label>
													</Dropdown.Item>
												))}
											</Dropdown.Menu>
										</Dropdown.Popover>
									</Dropdown>
									<span className="absolute px-2 py-1 mr-2 text-xs -translate-y-1/2 rounded-md opacity-0 pointer-events-none right-full top-1/2 whitespace-nowrap bg-foreground text-background group-hover:opacity-100">
										{user.name}
									</span>
								</div>
								<Button
									size="sm"
									variant="outline"
									onPress={logout}
								>
									Logout
								</Button>
							</>
						) : (
							<LinkButton href="/login">Login</LinkButton>
						)}
					</div>
				</div>

				{open && (
					<ul className="p-4 border-t border-separator sm:hidden">
						{links.map((l) => (
							<li key={l.href}>
								<Link
									href={l.href}
									className={`block py-2 ${linkClass(l.href)}`}
								>
									{l.label}
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</nav>
	);
}
