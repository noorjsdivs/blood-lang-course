import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { colorParts, SNIPPETS } from "../lib/snippets";

const COLOR = { plain: "", word: "font-semibold text-ember", comment: "text-soft" };

/** Four pieces of the wallet's own code. */
export function CodeTour() {
  return (
    <section aria-labelledby="code" className="reveal mt-20">
      <h2 id="code" className="text-3xl font-semibold tracking-tight sm:text-4xl">The rules the compiler checks</h2>
      <p className="mt-2 max-w-prose text-lg text-soft">Real code from this wallet. If somebody breaks one of these rules, the project does not build.</p>
      <TabGroup className="mt-8">
        <TabList className="flex flex-wrap gap-2">
          {SNIPPETS.map(({ tab }) => (
            <Tab key={tab} className="min-h-11 cursor-pointer rounded-full bg-raised px-5 font-medium transition-colors hover:bg-line data-selected:bg-action data-selected:text-on-action">
              {tab}
            </Tab>
          ))}
        </TabList>
        <TabPanels className="mt-5">
          {SNIPPETS.map(({ tab, title, text, file, code }) => (
            <TabPanel key={tab} className="grid animate-[enter_350ms_ease-out] grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 rounded-2xl bg-panel p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]">
              <div>
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-lg">{text}</p>
              </div>
              <figure className="min-w-0">
                <figcaption className="mb-2 text-soft">{file}</figcaption>
                <pre className="rounded-xl bg-raised p-5 font-mono leading-relaxed whitespace-pre-wrap wrap-anywhere">
                  <code>{colorParts(code).map((part, i) => <span key={i} className={COLOR[part.kind]}>{part.text}</span>)}</code>
                </pre>
              </figure>
            </TabPanel>
          ))}
        </TabPanels>
      </TabGroup>
    </section>
  );
}
