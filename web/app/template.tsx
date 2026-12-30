import type { ReactNode } from "react";

/** Next.js makes a new template for each page, so this animation plays every time you open one. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="animate-[enter_450ms_ease-out]">{children}</div>;
}
