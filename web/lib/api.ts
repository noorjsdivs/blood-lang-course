// The same shapes as in wallet/account.blood, wallet/store.blood and wallet/api.blood.
export type Account = { id: number; name: string; paisa: number };
export type Transfer = { id: number; from_id: number; to_id: number; paisa: number; sent_at: string };

/** A transfer that an AI assistant asked for. It waits for a person. */
export type MoneyRequest = { id: number; from_id: number; to_id: number; paisa: number; reason: string; status: string; asked_at: string };

/** An error with a message we can show to a person. */
export class ApiError extends Error {
  /** True if the API refused the request, so we know that nothing happened. */
  refused: boolean;

  constructor(message: string, refused: boolean) {
    super(message);
    this.refused = refused;
  }
}

export const getAccounts = () => request<Account[]>("/accounts");
export const getAllTransfers = () => request<Transfer[]>("/transfers");
export const getTransfers = (id: number) => request<Transfer[]>(`/accounts/${id}/transfers`);

export const createAccount = (name: string, paisa: number) =>
  request<Account>("/accounts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, paisa }),
  });

/**
 * Returns the sender's account with its new balance.
 * If the answer gets lost, call it again with the same key: the money moves only once.
 */
export const sendMoney = (from: number, to: number, paisa: number, key: string) =>
  request<Account>("/transfers", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({ from, to, paisa }),
  });

export const getRequests = () => request<MoneyRequest[]>("/requests");

/** Also the ones that are already answered, newest first. */
export const getAllRequests = () => request<MoneyRequest[]>("/requests/all");

/** Says yes or no, and returns the requests that are still open. Safe to call twice. */
export const answerRequest = (id: number, approve: boolean) =>
  request<MoneyRequest[]>(`/requests/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ approve }),
  });

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, { cache: "no-store", ...options }).catch(() => null);
  // When the Blood API is not running, Next.js answers with an error page that is not JSON.
  const body: unknown = await response?.json().catch(() => null);
  if (!response || body === null || body === undefined) {
    throw new ApiError("The wallet API is not answering. Is it running on port 8080?", false);
  }
  if (!response.ok) throw new ApiError(messageFrom(body), response.status < 500);
  return body as T;
}

/** Our errors carry a `message`. Errors from Blood's http package carry a `detail`. */
function messageFrom(body: unknown): string {
  if (typeof body === "object" && body !== null) {
    if ("message" in body && typeof body.message === "string") return sentence(body.message);
    if ("detail" in body && typeof body.detail === "string") return sentence(body.detail);
  }
  return "The wallet API refused this request.";
}

function sentence(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}
