import LinkButton from "@/components/LinkButton";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <h1 className="heading">This path leads nowhere</h1>
      <p className="my-6">The page you are looking for does not exist.</p>
      <LinkButton href="/">Back to home</LinkButton>
    </section>
  );
}
