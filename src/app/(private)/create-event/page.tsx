"use client";
import { useRouter } from "next/navigation";
import EventForm from "@/components/EventForm";
import PageSection from "@/components/PageSection";
import { api } from "@/lib/api";
import { success } from "@/lib/toast";

export default function CreateEvent() {
	const router = useRouter();
	return (
		<PageSection
			title="Create Event"
			intro="Tell your neighbours what, where and when."
		>
			<EventForm
				submitLabel="Create event"
				onSubmit={async (values) => {
					await api("/events", { method: "POST", body: values, auth: true });
					success("Event created successfully.");
					router.push("/events");
				}}
			/>
		</PageSection>
	);
}
