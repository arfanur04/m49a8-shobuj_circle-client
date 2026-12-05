"use client";
import { Skeleton } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import EventForm from "@/components/EventForm";
import Notice from "@/components/Notice";
import PageSection from "@/components/PageSection";
import { api } from "@/lib/api";
import type { CommunityEvent } from "@/lib/events";
import { success } from "@/lib/toast";
import { useFetch } from "@/lib/use-fetch";

export default function EditEvent() {
	const { id } = useParams<{ id: string }>();
	const router = useRouter();
	// Loading from "mine" means only the owner ever sees the form
	const { data, error, loading, reload } = useFetch<CommunityEvent[]>(
		"/events/mine",
		true,
	);
	const event = data?.find((e) => e._id === id);

	return (
		<PageSection title="Update Event">
			{loading ? (
				<Skeleton className="max-w-xl mx-auto h-96 rounded-2xl" />
			) : error ? (
				<Notice
					message={error}
					onRetry={reload}
				/>
			) : !event ? (
				<Notice
					message="This event was not found among your events."
					href="/manage-events"
					action="Back"
				/>
			) : (
				<EventForm
					initial={{
						title: event.title,
						description: event.description,
						eventType: event.eventType,
						thumbnail: event.thumbnail,
						location: event.location,
						eventDate: event.eventDate,
					}}
					submitLabel="Save changes"
					onSubmit={async (values) => {
						await api(`/events/${id}`, {
							method: "PUT",
							body: values,
							auth: true,
						});
						success("Event updated successfully.");
						router.push("/manage-events");
					}}
				/>
			)}
		</PageSection>
	);
}
