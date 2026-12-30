import { useEffect } from "react";
import type { MoneyRequest, Transfer } from "./api";

const RETRY_MS = 2000;

/**
 * Listens for finished transfers and for new requests, from this window or anywhere else.
 * `onConnect` runs each time the connection opens, because we may have missed something before that.
 */
export function useLiveNews(
  onTransfer: (transfer: Transfer) => void,
  onRequests: (open: MoneyRequest[]) => void,
  onConnect: () => void,
) {
  useEffect(() => {
    let events: EventSource;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function connect() {
      events = new EventSource("/api/events");
      events.addEventListener("hello", onConnect);
      events.addEventListener("transfer", (event) => onTransfer(JSON.parse(event.data) as Transfer));
      events.addEventListener("requests", (event) => onRequests(JSON.parse(event.data) as MoneyRequest[]));
      events.addEventListener("error", () => {
        // The browser reconnects by itself, but it gives up when it gets an error page.
        // That is what Next.js sends while the wallet API is not running.
        if (events.readyState === EventSource.CLOSED) timer = setTimeout(connect, RETRY_MS);
      });
    }

    connect();
    return () => {
      clearTimeout(timer);
      events.close();
    };
  }, [onTransfer, onRequests, onConnect]);
}
