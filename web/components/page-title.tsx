export function PageTitle({ title, children }: { title: string; children: string }) {
  return (
    <div className="mt-8 mb-7 max-w-prose">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-3 text-lg text-soft">{children}</p>
    </div>
  );
}
