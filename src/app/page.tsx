import { FaCalendarCheck, FaHandHoldingHeart, FaUsers } from "react-icons/fa6";
import EventList from "@/components/EventList";
import LinkButton from "@/components/LinkButton";
import Newsletter from "@/components/Newsletter";
import PageSection from "@/components/PageSection";
import Image from "next/image";

const features = [
	{
		Icon: FaHandHoldingHeart,
		title: "Start a drive",
		text: "Publish a cleanup, plantation or donation event with a date, place and photo.",
	},
	{
		Icon: FaUsers,
		title: "Join your neighbours",
		text: "Reserve your place in one click and see how many volunteers are coming.",
	},
	{
		Icon: FaCalendarCheck,
		title: "Keep track",
		text: "Your joined events are listed by date, and your own events stay easy to edit.",
	},
];

const gallery = [
	{ file: "cleanup", caption: "Street cleanup" },
	{ file: "plantation", caption: "Tree plantation" },
	{ file: "donation", caption: "Winter clothes drive" },
	{ file: "health", caption: "Health camp" },
	{ file: "education", caption: "Book sharing" },
	{ file: "awareness", caption: "Awareness walk" },
];

export default function Home() {
	return (
		<>
			<section className="pt-8 container-page">
				<div className="rounded-[2.5rem] bg-linear-to-br from-[#14452f] to-[#3f7d4a] py-20 text-center text-white md:py-28">
					<h1 className="max-w-3xl mx-auto text-4xl font-bold leading-tight font-display md:text-6xl">
						Small hands, greener neighbourhoods
					</h1>
					<p className="max-w-xl mx-auto my-6 text-lg leading-relaxed">
						Find a social service event near you, or start one and invite your
						community.
					</p>
					<div className="flex flex-wrap justify-center gap-3">
						<LinkButton
							href="/events"
							variant="inverse"
						>
							Find an event
						</LinkButton>
						<LinkButton
							href="/create-event"
							variant="outline"
						>
							Start a drive
						</LinkButton>
					</div>
				</div>
			</section>

			<PageSection
				title="Why Shobuj Circle"
				intro="Everything a neighbourhood needs to turn good intentions into a planned day."
			>
				<div className="card-grid">
					{features.map(({ Icon, title, text }) => (
						<article
							key={title}
							className="p-8 text-center border rounded-3xl border-accent/20"
						>
							<Icon
								className="mx-auto mb-4 text-4xl text-accent"
								aria-hidden
							/>
							<h3 className="mb-2 text-xl font-semibold">{title}</h3>
							<p className="leading-relaxed">{text}</p>
						</article>
					))}
				</div>
			</PageSection>

			<PageSection
				title="Upcoming this season"
				intro="The six events happening soonest."
			>
				<EventList
					path="/events?limit=6"
					empty="No upcoming events yet. Be the first to create one."
				/>
				<div className="mt-8 text-center">
					<LinkButton href="/events">See all events</LinkButton>
				</div>
			</PageSection>

			<PageSection
				title="Recently completed"
				intro="The six most recent past events."
			>
				<EventList
					path="/events?past=true&limit=6"
					empty="No past events yet."
				/>
			</PageSection>

			<PageSection
				title="Moments of service"
				intro="The kinds of work our circle gathers for."
			>
				<div className="card-grid">
					{gallery.map((g) => (
						<figure
							key={g.file}
							className="overflow-hidden border rounded-3xl border-accent/20"
						>
							<Image
								src={`/gallery/${g.file}.svg`}
								alt={g.caption}
								className="object-cover w-full h-56"
								width={500}
								height={500}
							/>
							<figcaption className="p-3 text-center">{g.caption}</figcaption>
						</figure>
					))}
				</div>
			</PageSection>

			<Newsletter />
		</>
	);
}
