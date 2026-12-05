"use client";
import { Button } from "@heroui/react";
import LinkButton from "./LinkButton";

export default function Notice({ message, onRetry, href, action }: { message: string; onRetry?: () => void; href?: string; action?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-accent/40 p-10 text-center">
      <p className="mb-4">{message}</p>
      {onRetry && <Button variant="primary" onPress={onRetry}>Try again</Button>}
      {href && <LinkButton href={href}>{action ?? "Continue"}</LinkButton>}
    </div>
  );
}
