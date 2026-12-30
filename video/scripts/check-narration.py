#!/usr/bin/env python3
"""Check part scripts against STYLE.md §3–4.

    python3 video/scripts/check-narration.py video/parts/*/audio.md

Prints one line per warning and a summary per file (words, estimated voice length).
Exits 1 when any file has a warning.
"""

import re
import sys
from pathlib import Path

WPM = 184
MAX_SENTENCE = 32
MAX_PARAGRAPH = 4

NUMBER_WORDS = (
    "one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|"
    "sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty"
)
CHECKS = [
    (re.compile(r"[*#`_~<>{}|\\]"), "markdown or code character"),
    (re.compile(r"\[(?!pause(?: \d+(?:\.\d+)?s)?\])[^\]]*\]"), "bracket that isn't [pause] or [pause Ns]"),
    (re.compile(r"/"), "slash (paths, URLs and 'a/b' are read aloud)"),
    (re.compile(r"https?:|www\.|\.(?:com|org|io|dev|app|ts|tsx|js|mjs|json|css|md|env)\b", re.I), "URL or file path"),
    (re.compile(r"\b[A-Z]{2,}\b"), "all-caps word (spell initialisms with spaces: A P I)"),
    (re.compile(r"\d,"), "digit right before a comma (the comma is lost)"),
    (re.compile(rf"\b(?:part|chapter|episode|lesson)\s+(?:\d+|{NUMBER_WORDS})\b", re.I), "part number (refer by topic)"),
    (re.compile(r"[\U0001F000-\U0001FFFF\u2600-\u27BF\u2B00-\u2BFF]"), "emoji or symbol"),
    (re.compile(r"[→←✓✗•…]"), "symbol character"),
]
# The wallet has an AI assistant as a feature, so the parts that show it may name it. The others may not.
AI_RE = re.compile(r"\b(?:A I|A\.I\.|artificial intelligence|Claude|ChatGPT|G P T|Copilot|Cursor|L L M|prompt engineering)\b", re.I)
AI_PARTS = ("00-", "14-", "16-")
PAUSE_RE = re.compile(r"\[pause(?: (\d+(?:\.\d+)?)s)?\]")


def narration_of(text: str):
    fences = [m.start() for m in re.finditer(r"^```", text, re.M)]
    return fences, re.search(r"^```text\n(.*?)^```", text, re.M | re.S)


def section(text: str, title: str) -> str:
    m = re.search(rf"^## {re.escape(title)}\s*\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    return m.group(1) if m else ""


def words_in(s: str) -> list[str]:
    return re.findall(r"[A-Za-z0-9][A-Za-z0-9'’\-]*", PAUSE_RE.sub(" ", s))


def check(path: Path) -> tuple[list[str], dict]:
    text = path.read_text(encoding="utf8")
    warnings: list[str] = []
    is_trailer = "00-trailer" in str(path)
    checks = CHECKS if path.parent.name.startswith(AI_PARTS) else [*CHECKS, (AI_RE, "mentions AI tools")]

    fences, block = narration_of(text)
    if not block:
        return [f"{path}: no ```text narration block"], {}
    if len(fences) != 2:
        warnings.append(f"{path}: {len(fences)} fence lines; the narration must be the only fenced block")
    for title in ("Voice Studio brief", "What's on screen", "Narration", "Scene map", "Facts behind every line"):
        if f"## {title}" not in text:
            warnings.append(f"{path}: missing section '## {title}'")
    if "| Field" not in section(text, "Voice Studio brief"):
        warnings.append(f"{path}: the Voice Studio brief must be a table")

    narration = block.group(1)
    start_line = text[: block.start(1)].count("\n") + 1
    paragraphs: list[tuple[int, str]] = []
    buf: list[str] = []
    buf_line = start_line
    for i, line in enumerate(narration.split("\n")):
        if line.strip():
            if not buf:
                buf_line = start_line + i
            buf.append(line.strip())
        elif buf:
            paragraphs.append((buf_line, " ".join(buf)))
            buf = []
    if buf:
        paragraphs.append((buf_line, " ".join(buf)))

    for line_no, para in paragraphs:
        where = f"{path}:{line_no}"
        for rx, why in checks:
            m = rx.search(para)
            if m:
                warnings.append(f"{where}: {why}: “{para[max(0, m.start() - 25): m.end() + 25]}”")
        sentences = [s for s in re.split(r"(?<=[.!?])\s+", PAUSE_RE.sub("", para).strip()) if words_in(s)]
        if len(sentences) > MAX_PARAGRAPH:
            warnings.append(f"{where}: paragraph has {len(sentences)} sentences (max {MAX_PARAGRAPH})")
        for s in sentences:
            n = len(words_in(s))
            if n > MAX_SENTENCE:
                warnings.append(f"{where}: sentence of {n} words (max {MAX_SENTENCE}): “{s[:70]}…”")

    if not is_trailer:
        for rx, why in [
            (re.compile(r"Welcome to React B D", re.I), "only the trailer says 'Welcome to React B D'"),
            (re.compile(r"\b(?:I'm Noor|my name is)\b", re.I), "no self-introduction outside the trailer"),
        ]:
            if rx.search(narration):
                warnings.append(f"{path}: {why}")

    # Scene map quotes must each appear exactly once.
    flat = re.sub(r"\s+", " ", narration).lower()
    for row in section(text, "Scene map").splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(cells) < 2 or cells[0].lower().startswith(("scene", "---", "-")):
            continue
        m = re.search(r"[\"“](.+?)[\"”]", cells[1])
        if not m:
            warnings.append(f"{path}: scene '{cells[0]}' has no quoted first words")
            continue
        quote = re.sub(r"\s+", " ", m.group(1)).lower().rstrip(".,")
        count = flat.count(quote)
        if count != 1:
            warnings.append(f"{path}: scene '{cells[0]}' quote “{m.group(1)}” appears {count} times in the narration")

    n_words = len(words_in(narration))
    pauses = sum(float(p) if p else 0.8 for p in PAUSE_RE.findall(narration))
    seconds = n_words / WPM * 60 + pauses + 0.6 * max(0, len(paragraphs) - 1)
    return warnings, {"words": n_words, "seconds": seconds, "paragraphs": len(paragraphs)}


def main() -> int:
    paths = [Path(p) for p in sys.argv[1:]]
    if not paths:
        print(__doc__)
        return 2
    total = 0
    for p in paths:
        warnings, stats = check(p)
        total += len(warnings)
        for w in warnings:
            print(w)
        if stats:
            s = stats["seconds"]
            print(f"  {p.parent.name}: {stats['words']} words, ~{int(s // 60)}:{int(s % 60):02d} voice, "
                  f"{stats['paragraphs']} paragraphs, {len(warnings)} warning(s)")
    print(f"{len(paths)} file(s), {total} warning(s)")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
