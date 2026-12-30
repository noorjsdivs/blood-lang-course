"use client";

import dynamic from "next/dynamic";
import { Component, type ComponentProps, type ReactNode } from "react";
import type Scene from "./scene";

// Three.js is large and needs a browser, so it loads after the page is already usable.
const LazyScene = dynamic(() => import("./scene"), { ssr: false });

/** The coins are an extra: everything they do can also be done with the dropdown. */
export function CoinStage(props: ComponentProps<typeof Scene>) {
  return (
    // The canvas has a fixed width. `absolute` keeps it from holding the page open when the screen gets narrower.
    <div aria-hidden className="relative h-full overflow-hidden">
      <div className="absolute inset-0">
        <HideIfBroken>
          <LazyScene {...props} />
        </HideIfBroken>
      </div>
    </div>
  );
}

/** Some browsers have no 3D graphics. The wallet must still work there. */
class HideIfBroken extends Component<{ children: ReactNode }, { broken: boolean }> {
  override state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  override render() {
    return this.state.broken ? null : this.props.children;
  }
}
