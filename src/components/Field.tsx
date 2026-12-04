"use client";
import { FieldError, Input, Label, TextArea, TextField } from "@heroui/react";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  min?: string;
  multiline?: boolean;
};

export default function Field({ label, value, onChange, error, type = "text", min, multiline }: Props) {
  return (
    <TextField className="flex w-full flex-col gap-1" type={type} value={value} onChange={onChange} isInvalid={Boolean(error)}>
      <Label>{label}</Label>
      {multiline ? <TextArea rows={4} /> : <Input min={min} />}
      <FieldError>{error}</FieldError>
    </TextField>
  );
}
