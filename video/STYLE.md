# STYLE.md: how every part is written

Every `parts/NN-slug/audio.md` follows this file. It is the same setup as the Schola course, made smaller for Blood Wallet.
Voice Studio's own rules are in `docs/TTS_SCRIPT_FORMAT.md` of the `voice-recorder` project.

**The promise:** a viewer who types or copies every file shown, in the order shown, ends with the whole working wallet.

**Blood comes first.** Each part exists to teach something about the language. React gets the time it needs to work, and every
React part still says what Blood does on the other side.

## 1. How a part teaches

1. **Where we are.** What works now, and what is still missing or wrong.
2. **Why before how.** The idea in plain words, before any file opens.
3. **Build it, file by file.** What the file is for, the one or two lines that matter, and why a harder function exists.
   Never read code aloud.
4. **TypeScript next to Blood.** One thing the viewer already knows, side by side.
5. **Run it.** Exactly what to run and exactly what should appear. Show one common mistake and its real error.
6. **The bridge.** One or two sentences into the next topic, by topic and never by number.

**Who is watching:** a React and TypeScript developer who has never seen Blood. Explain each new Blood word once.

## 2. The sections of an `audio.md`

| Section | What is in it |
|---|---|
| Title and one line of facts | Part number, tag, files, voice length, what comes before and after |
| `## Voice Studio brief` | A table: project, voice, style, length, audience, goal, must mention, must not mention |
| `## What's on screen` | Every file, command, checkpoint and diagram, in order |
| `## Narration` | **The only fenced block in the file.** Voice Studio reads this block and nothing else |
| `## Scene map` | The first 3 to 8 words of each scene, copied exactly. They appear only once in the narration |
| `## Facts behind every line` | Each number, name and behavior, with the file or command that proves it |

**Voice:** Noor – OrbitX clear, about 184 words a minute.

## 3. Modes on screen

| Mode | When |
|---|---|
| TYPE | A new file of 40 lines or fewer. Typed live |
| SHOW | A longer file. Paged, 40 lines a page |
| GROWS | A file that changes. Show only the changed lines |
| ASSET | A file that is not typed, such as `rules.wasm` |
| COMMAND | A command, with its real output |
| RUN | A checkpoint: the app or a green test run |
| VISUAL | A diagram, for something code cannot show |

From the React dashboard on, the editor is on the left and the browser on the right.

## 4. Narration rules

- Paragraphs of at most 4 sentences, sentences of at most 32 words, a blank line between paragraphs.
- `[pause]` and `[pause 1.2s]` are the only brackets.
- No markdown, slashes, addresses, file names, emoji or all-caps words. Say "the transfer file", not its path.
- Spell letters with spaces: `A P I`, `J S O N`. The table in `audio.md` has the rest.
- Start each paragraph with a soft word such as "Now", "So", "Here" or "This". The voice can swallow the first word.
- No part numbers. Only the trailer says "Welcome to React B D" and "I'm Noor".
- Ask for likes and subscribers only in the trailer, once in the middle of the course, and in the last part.
- **AI:** the wallet has an AI assistant, so the trailer, the assistant part and the last part may name it. No other part does.
- Say what a check proves and what it does not. The model check covers a small model, never the whole app.
- If a claim has no file or command behind it, cut it.

## 5. Before a part is done

```bash
python3 video/scripts/check-narration.py video/parts/*/audio.md
```

It must say `0 warning(s)`. Then follow the part yourself in an empty folder, or from the tag before it, and compare the output.
