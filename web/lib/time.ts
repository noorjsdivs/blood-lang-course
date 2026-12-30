/** The API sends UTC, such as "2026-12-30 10:05:52". Show it in the person's own time zone. */
export function localTime(utc: string): string {
  return new Date(`${utc.replace(" ", "T")}Z`).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}
