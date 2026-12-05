"use client";
import { Card, Skeleton } from "@heroui/react";

export default function CardSkeletons({ count = 6 }: { count?: number }) {
  return (
    <div className="card-grid" aria-label="Loading events">
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} className="gap-3">
          <Skeleton className="h-44 rounded-lg" />
          <Skeleton className="h-4 w-1/3 rounded" />
          <Skeleton className="h-6 w-4/5 rounded" />
          <Skeleton className="h-4 w-3/5 rounded" />
          <Skeleton className="h-10 rounded-full" />
        </Card>
      ))}
    </div>
  );
}
