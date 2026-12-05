"use client";
import { Button, Input } from "@heroui/react";

// Design only: the assignment asks for no newsletter functionality
export default function Newsletter() {
  return (
    <section className="container-page py-12">
      <div className="rounded-3xl bg-accent/10 px-6 py-12 text-center">
        <h2 className="heading">Get the weekend plan</h2>
        <p className="mx-auto my-4 max-w-xl leading-relaxed">A short note about new drives near you, so you can pick where to lend a hand.</p>
        <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
          <Input type="email" aria-label="Email address" placeholder="Your email address" className="w-full" />
          <Button variant="primary" className="shrink-0">Subscribe</Button>
        </div>
      </div>
    </section>
  );
}
