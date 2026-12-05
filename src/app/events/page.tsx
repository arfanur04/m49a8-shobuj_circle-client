import EventList from "@/components/EventList";
import PageSection from "@/components/PageSection";

export default function EventsPage() {
  return (
    <PageSection title="Upcoming Events" intro="Choose a date, show up, and make your area a little better.">
      <EventList path="/events" empty="No upcoming events right now. Please check back soon." />
    </PageSection>
  );
}
