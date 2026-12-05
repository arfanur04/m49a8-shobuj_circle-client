"use client";
import type { CommunityEvent } from "@/lib/events";
import { useFetch } from "@/lib/use-fetch";
import CardSkeletons from "./CardSkeletons";
import EventCard from "./EventCard";
import Notice from "./Notice";

export default function EventList({
	path,
	auth,
	empty,
	skeletons,
}: {
	path: string;
	auth?: boolean;
	empty: string;
	skeletons?: number;
}) {
	const { data, error, loading, reload } = useFetch<CommunityEvent[]>(
		path,
		auth,
	);
	if (loading) return <CardSkeletons count={skeletons} />;
	if (error)
		return (
			<Notice
				message={error}
				onRetry={reload}
			/>
		);
	if (!data?.length)
		return (
			<Notice
				message={empty}
				href="/events"
				action="Browse events"
			/>
		);
	return (
		<div className="card-grid">
			{data.map((e) => (
				<EventCard
					key={e._id}
					event={e}
				/>
			))}
		</div>
	);
}
