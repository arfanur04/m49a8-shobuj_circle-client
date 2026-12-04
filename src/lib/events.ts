export const EVENT_TYPES = [
	"Cleanup",
	"Plantation",
	"Donation",
	"Health Camp",
	"Education",
	"Awareness",
];

export interface EventInput {
	title: string;
	description: string;
	eventType: string;
	thumbnail: string;
	location: string;
	eventDate: string;
}

export interface CommunityEvent extends EventInput {
	_id: string;
	creatorName: string;
	participants?: number;
}

const dhaka = (date: Date) =>
	new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(date);
export const today = () => dhaka(new Date());
export const tomorrow = () => dhaka(new Date(Date.now() + 86_400_000));

export const formatDate = (value: string) =>
	new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});

export function isHttpUrl(value: string) {
	try {
		return ["http:", "https:"].includes(new URL(value).protocol);
	} catch {
		return false;
	}
}

export function validateEvent(v: EventInput, currentDate?: string) {
	const errors: Partial<Record<keyof EventInput, string>> = {};
	if (v.title.trim().length < 5 || v.title.trim().length > 100)
		errors.title = "Use 5 to 100 characters.";
	if (v.description.trim().length < 20 || v.description.trim().length > 2000)
		errors.description = "Use 20 to 2000 characters.";
	if (!EVENT_TYPES.includes(v.eventType))
		errors.eventType = "Choose an event type.";
	if (!isHttpUrl(v.thumbnail.trim()))
		errors.thumbnail = "Enter a valid image URL.";
	if (v.location.trim().length < 3 || v.location.trim().length > 150)
		errors.location = "Use 3 to 150 characters.";
	if (!v.eventDate) errors.eventDate = "Choose a date.";
	else if (v.eventDate !== currentDate && v.eventDate <= today())
		errors.eventDate = "The date must be in the future.";
	return errors;
}
