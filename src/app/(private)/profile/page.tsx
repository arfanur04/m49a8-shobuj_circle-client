"use client";
import { Avatar, Button, Skeleton } from "@heroui/react";
import { useState } from "react";
import Field from "@/components/Field";
import PageSection from "@/components/PageSection";
import { authClient } from "@/lib/auth-client";
import { isHttpUrl } from "@/lib/events";
import { failure, success } from "@/lib/toast";

type User = { name: string; email: string; image?: string | null };

function ProfileForm({ user }: { user: User }) {
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image ?? "");
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return failure("Name must be at least 2 characters.");
    if (!isHttpUrl(image.trim())) return failure("Enter a valid photo URL.");
    setBusy(true);
    const { error } = await authClient.updateUser({ name: name.trim(), image: image.trim() });
    setBusy(false);
    if (error) return failure(error.message);
    success("Profile updated.");
  }

  return (
    <form noValidate onSubmit={save} className="mx-auto flex max-w-md flex-col items-center gap-4">
      <Avatar size="lg" color="accent">
        <Avatar.Image src={user.image ?? undefined} alt={user.name} />
        <Avatar.Fallback>{user.name.slice(0, 2).toUpperCase()}</Avatar.Fallback>
      </Avatar>
      <p>{user.email}</p>
      <Field label="Name" value={name} onChange={setName} />
      <Field label="Photo URL" type="url" value={image} onChange={setImage} />
      <Button type="submit" variant="primary" fullWidth isPending={busy}>{busy ? "Saving..." : "Update profile"}</Button>
    </form>
  );
}

export default function Profile() {
  const { data: session, isPending } = authClient.useSession();
  return (
    <PageSection title="My Profile">
      {isPending || !session ? (
        <Skeleton className="mx-auto h-80 max-w-md rounded-2xl" />
      ) : (
        <ProfileForm key={session.user.id} user={session.user} />
      )}
    </PageSection>
  );
}
