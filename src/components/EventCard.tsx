"use client";
import { Card, Chip } from "@heroui/react";
import { FaCalendarDay, FaLocationDot } from "react-icons/fa6";
import { formatDate, type CommunityEvent } from "@/lib/events";
import LinkButton from "./LinkButton";
import SafeImage from "./SafeImage";

export default function EventCard({ event }: { event: CommunityEvent }) {
  return (
    <Card className="flex h-full flex-col">
      <SafeImage src={event.thumbnail} alt={event.title} className="h-48 w-full rounded-2xl object-cover" />
      <Card.Content className="flex flex-1 flex-col gap-2">
        <Chip color="accent" variant="soft" size="sm" className="w-fit">{event.eventType}</Chip>
        <h3 className="line-clamp-2 min-h-14 text-lg font-semibold">{event.title}</h3>
        <p className="flex items-center gap-2 text-sm"><FaLocationDot className="shrink-0" /><span className="truncate">{event.location}</span></p>
        <p className="flex items-center gap-2 text-sm"><FaCalendarDay /> {formatDate(event.eventDate)}</p>
      </Card.Content>
      <Card.Footer>
        <LinkButton href={`/events/${event._id}`} className="w-full">View Event</LinkButton>
      </Card.Footer>
    </Card>
  );
}
