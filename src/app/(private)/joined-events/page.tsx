import EventList from "@/components/EventList";
import PageSection from "@/components/PageSection";

export default function JoinedEvents() {
	return (
		<PageSection
			title="Joined Events"
			intro="Your commitments, sorted by event date."
		>
			<EventList
				path="/events/joined"
				auth
				empty="You have not joined any event yet."
			/>
		</PageSection>
	);
}
