import { toast } from "@heroui/react";

export const success = (message: string) => toast.success(message);
export const failure = (error: unknown) =>
	toast.danger(error instanceof Error ? error.message : String(error));
