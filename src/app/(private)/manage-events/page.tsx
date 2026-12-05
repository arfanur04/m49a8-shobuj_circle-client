"use client";
import { Button, Card, Modal, Skeleton } from "@heroui/react";
import { useState } from "react";
import LinkButton from "@/components/LinkButton";
import Notice from "@/components/Notice";
import PageSection from "@/components/PageSection";
import SafeImage from "@/components/SafeImage";
import { api } from "@/lib/api";
import { formatDate, type CommunityEvent } from "@/lib/events";
import { failure, success } from "@/lib/toast";
import { useFetch } from "@/lib/use-fetch";

export default function ManageEvents() {
	const { data, error, loading, reload } = useFetch<CommunityEvent[]>(
		"/events/mine",
		true,
	);
	const [target, setTarget] = useState<CommunityEvent | null>(null);
	const [busy, setBusy] = useState(false);

	async function remove() {
		if (!target) return;
		setBusy(true);
		try {
			await api(`/events/${target._id}`, { method: "DELETE", auth: true });
			success("Event deleted.");
			setTarget(null);
			reload();
		} catch (e) {
			failure(e);
		} finally {
			setBusy(false);
		}
	}

	return (
		<PageSection
			title="Manage Events"
			intro="Update or remove the events you created."
		>
			{loading ? (
				<div className="space-y-4">
					{[1, 2, 3].map((i) => (
						<Skeleton
							key={i}
							className="h-28 rounded-2xl"
						/>
					))}
				</div>
			) : error ? (
				<Notice
					message={error}
					onRetry={reload}
				/>
			) : !data?.length ? (
				<Notice
					message="You have not created any event yet."
					href="/create-event"
					action="Create event"
				/>
			) : (
				<ul className="space-y-4">
					{data.map((event) => (
						<li key={event._id}>
							<Card>
								<Card.Content className="flex flex-col gap-4 sm:flex-row sm:items-center">
									<SafeImage
										src={event.thumbnail}
										alt={event.title}
										className="object-cover w-full h-28 rounded-xl sm:w-40"
									/>
									<div className="flex-1">
										<h2 className="text-lg font-semibold">{event.title}</h2>
										<p className="text-sm">
											{event.eventType} · {formatDate(event.eventDate)} ·{" "}
											{event.location}
										</p>
									</div>
									<div className="flex gap-2">
										<LinkButton
											href={`/events/${event._id}`}
											variant="soft"
										>
											View
										</LinkButton>
										<LinkButton href={`/manage-events/${event._id}/edit`}>
											Update
										</LinkButton>
										<Button
											variant="danger"
											onPress={() => setTarget(event)}
										>
											Delete
										</Button>
									</div>
								</Card.Content>
							</Card>
						</li>
					))}
				</ul>
			)}
			<Modal.Backdrop
				isOpen={Boolean(target)}
				onOpenChange={(isOpen) => !isOpen && setTarget(null)}
			>
				<Modal.Container>
					<Modal.Dialog>
						<Modal.Header>
							<Modal.Heading>Delete this event?</Modal.Heading>
						</Modal.Header>
						<Modal.Body>
							<p>
								{target?.title} and its volunteer list will be removed
								permanently.
							</p>
						</Modal.Body>
						<Modal.Footer>
							<Button
								variant="tertiary"
								onPress={() => setTarget(null)}
							>
								Cancel
							</Button>
							<Button
								variant="danger"
								isPending={busy}
								onPress={remove}
							>
								{busy ? "Deleting..." : "Delete"}
							</Button>
						</Modal.Footer>
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
		</PageSection>
	);
}
