// The rules from rules/rules.blood, compiled to WebAssembly. The API runs the same Blood code,
// so the form and the API cannot disagree.

const ANSWERS = ["ok", "invalid", "too much"] as const;
export type Answer = (typeof ANSWERS)[number];
export type Rules = { check: (balance: number, paisa: number) => Answer; most: number };

/** What Blood gives us. Its u64 is a BigInt in JavaScript. */
type Exports = {
  check_send: (balance: bigint, paisa: bigint) => number;
  max_transfer: () => bigint;
  __wasm_call_ctors?: () => void;
};

export async function startRules(file: BufferSource): Promise<Rules> {
  const { instance } = await WebAssembly.instantiate(file);
  const blood = instance.exports as unknown as Exports;
  blood.__wasm_call_ctors?.(); // Blood's own setup, once
  return {
    check: (balance, paisa) => {
      const answer = ANSWERS[blood.check_send(BigInt(balance), BigInt(paisa))];
      if (!answer) throw new Error("rules.wasm is out of date. See docs/ch15.md.");
      return answer;
    },
    most: Number(blood.max_transfer()),
  };
}
