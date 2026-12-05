"use client";
import { Button, FieldError, Label, ListBox, Select } from "@heroui/react";
import { useState } from "react";
import { EVENT_TYPES, tomorrow, validateEvent, type EventInput } from "@/lib/events";
import { failure } from "@/lib/toast";
import Field from "./Field";

const blank: EventInput = { title: "", description: "", eventType: "", thumbnail: "", location: "", eventDate: "" };

export default function EventForm({ initial, submitLabel, onSubmit }: { initial?: EventInput; submitLabel: string; onSubmit: (v: EventInput) => Promise<void> }) {
  const [values, setValues] = useState<EventInput>(initial ?? blank);
  const [errors, setErrors] = useState<ReturnType<typeof validateEvent>>({});
  const [busy, setBusy] = useState(false);

  const field = (name: keyof EventInput) => ({
    value: values[name],
    onChange: (v: string) => setValues((old) => ({ ...old, [name]: v })),
    error: errors[name],
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateEvent(values, initial?.eventDate);
    setErrors(found);
    if (Object.keys(found).length) return failure("Please fix the highlighted fields.");
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (error) {
      failure(error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="mx-auto flex max-w-xl flex-col gap-4">
      <Field label="Title" {...field("title")} />
      <Field label="Description" multiline {...field("description")} />
      <Select
        className="flex w-full flex-col gap-1"
        placeholder="Choose a type"
        value={values.eventType || null}
        onChange={(key) => setValues((old) => ({ ...old, eventType: String(key ?? "") }))}
        isInvalid={Boolean(errors.eventType)}
      >
        <Label>Event type</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            {EVENT_TYPES.map((t) => (
              <ListBox.Item key={t} id={t} textValue={t}>
                {t}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
        <FieldError>{errors.eventType}</FieldError>
      </Select>
      <Field label="Thumbnail image URL" type="url" {...field("thumbnail")} />
      <Field label="Location" {...field("location")} />
      <Field label="Event date" type="date" min={tomorrow()} {...field("eventDate")} />
      <Button type="submit" variant="primary" size="lg" fullWidth isPending={busy}>{busy ? "Saving..." : submitLabel}</Button>
    </form>
  );
}
