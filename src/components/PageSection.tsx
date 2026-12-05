export default function PageSection({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section className="container-page py-12">
      <header className="mb-8 text-center">
        <h1 className="heading">{title}</h1>
        {intro && <p className="mx-auto mt-3 max-w-2xl leading-relaxed">{intro}</p>}
      </header>
      {children}
    </section>
  );
}
