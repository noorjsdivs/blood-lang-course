const BUILT_WITH = [
  { name: "Blood", url: "https://blood-lang.org" },
  { name: "Next.js", url: "https://nextjs.org" },
  { name: "Three.js", url: "https://threejs.org" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto pt-12">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-2xl bg-panel px-5 py-6">
        <div className="max-w-prose">
          <p className="text-lg font-bold">Blood Wallet</p>
          <p className="text-soft">A learning project. It runs on this computer, and the money is not real.</p>
        </div>
        <nav aria-label="Built with" className="flex flex-wrap items-center gap-x-6">
          <span className="text-soft">Built with</span>
          {BUILT_WITH.map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-medium underline decoration-soft underline-offset-4 hover:decoration-current">
              {name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
