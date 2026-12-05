"use client";
import { Button, Chip, Skeleton } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Notice from "@/components/Notice";
import SafeImage from "@/components/SafeImage";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatDate, today, type CommunityEvent } from "@/lib/events";
import { failure, success } from "@/lib/toast";
import { useFetch } from "@/lib/use-fetch";

export default function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { data: event, error, loading, reload } = useFetch<CommunityEvent>(`/events/${id}`);
  const [joinedKey, setJoinedKey] = useState("");
  const [busy, setBusy] = useState(false);
  const email = session?.user.email;
  const membershipKey = `${email}:${id}`;
  const joined = Boolean(email) && joinedKey === membershipKey;

  useEffect(() => {
    if (!email) return;
    api<{ joined: boolean }>(`/events/${id}/membership`, { auth: true })
      .then((r) => r.joined && setJoinedKey(`${email}:${id}`))
      .catch(failure);
  }, [id, email]);

  async function join() {
    if (!session) return router.push(`/login?next=/events/${id}`);
    setBusy(true);
    try {
      await api(`/events/${id}/join`, { method: "POST", auth: true });
      setJoinedKey(membershipKey);
      success("You have joined this event.");
      reload();
    } catch (e) {
      failure(e);
    } finally {
      setBusy(false);
    }
  }

  if (loading && !event) {
    return (
      <div className="container-page max-w-3xl space-y-4 py-12">
        <Skeleton className="h-80 rounded-3xl" />
        <Skeleton className="h-10 w-2/3 rounded" />
        <Skeleton className="h-32 rounded" />
      </div>
    );
  }
  if (error || !event) return <div className="container-page py-12"><Notice message={error || "Event not found."} href="/events" action="Back to events" /></div>;

  const over = event.eventDate < today();
  return (
    <article className="container-page max-w-3xl space-y-5 py-12">
      <SafeImage src={event.thumbnail} alt={event.title} className="h-80 w-full rounded-3xl object-cover" />
      <Chip color="accent" variant="soft" className="w-fit">{event.eventType}</Chip>
      <h1 className="heading">{event.title}</h1>
      <dl className="grid gap-2 sm:grid-cols-2">
        <div><dt className="font-semibold">Date</dt><dd>{formatDate(event.eventDate)}</dd></div>
        <div><dt className="font-semibold">Location</dt><dd>{event.location}</dd></div>
        <div><dt className="font-semibold">Organiser</dt><dd>{event.creatorName}</dd></div>
        <div><dt className="font-semibold">Volunteers joined</dt><dd>{event.participants ?? 0}</dd></div>
      </dl>
      <p className="whitespace-pre-line leading-relaxed">{event.description}</p>
      <Button variant="primary" size="lg" fullWidth onPress={join} isPending={busy || isPending} isDisabled={joined || over}>
        {busy ? "Joining..." : over ? "Event has ended" : joined ? "Already joined" : "Join Event"}
      </Button>
    </article>
  );
}
