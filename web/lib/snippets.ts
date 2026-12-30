/** Pieces of the real Blood code. `snippets.test.ts` fails if one of them is not in its file any more. */
export const SNIPPETS = [
  {
    tab: "Amounts",
    title: "A wrong amount cannot get in",
    text: "This type is a number with a rule. A function that takes an Amount never has to check it again.",
    file: "rules/rules.blood",
    code: `pub type Amount = u64 where self > 0 && self <= MAX_TRANSFER

/// Can an account with this balance pay this amount?
pub fn can_pay(balance: u64, amount: Amount) -> bool { balance >= amount }`,
  },
  {
    tab: "Errors",
    title: "Every refusal has a name",
    text: "Add a new reason to this list, and the project does not compile until every place knows what to say.",
    file: "wallet/transfer_error.blood",
    code: `pub enum TransferError {
    SameAccount,
    AccountNotFound { id: u64 },
    InsufficientFunds { balance: u64, needed: u64 },
    /// The same key came back with a different sender, receiver or amount.
    KeyReused,
}`,
  },
  {
    tab: "Effects",
    title: "A function says what it touches",
    text: "After “needs” you see everything it uses from outside. In tests, we swap the store and the clock for simple ones.",
    file: "wallet/transfer.blood",
    code: `pub fn send(from: u64, to: u64, amount: rules.Amount, key: Option<str> = .None) needs { Store, std.sys.Clock } fails { TransferError, StoreError } {
    if from == to { fail .SameAccount }`,
  },
  {
    tab: "Assistant",
    title: "The AI can ask, but not send",
    text: "This is all the assistant’s code can reach. If it tries to move money, it does not compile.",
    file: "wallet/desk.blood",
    code: `pub service Desk {
    fn accounts() -> Vec<Account> fails { StoreError }
    fn transfers(account: u64) -> Vec<Transfer> fails { StoreError }
    fn ask_to_send(from: u64, to: u64, paisa: u64, reason: str) -> Request fails { RequestError, StoreError }
    fn request(id: u64) -> Option<Request> fails { StoreError }
}`,
  },
];

export type Part = { text: string; kind: "plain" | "word" | "comment" };

/** Splits code into parts to color. Enough for the pieces above, and not a real Blood parser. */
export function colorParts(code: string): Part[] {
  const pattern = /(\/\/.*)|\b(pub|fn|type|where|enum|service|needs|fails|fail|if)\b/g;
  const parts: Part[] = [];
  let end = 0;
  for (const match of code.matchAll(pattern)) {
    parts.push({ text: code.slice(end, match.index), kind: "plain" }, { text: match[0], kind: match[1] ? "comment" : "word" });
    end = match.index + match[0].length;
  }
  return [...parts, { text: code.slice(end), kind: "plain" }];
}
