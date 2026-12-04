# Research: The One-Sentence Office Joke-Off

Research completed on 4 December 2026, before creating any entry file.

## Local sources and scope

Parsed `refs/requirements.json` with Python's standard `json` module. The reference is one 148,299-byte JSON line, so it was inspected through a root inventory and bounded extracts: competition metadata, deadlines, entry fee, deliverables, all 57 checks in four batches, transcript details, and `how_to_submit.readme_template`.

Read `refs/RESEARCH-prev.md` for runtime lessons and inspected `refs/prev-main.ts`, `refs/prev-joke.txt`, `refs/prev-README.md`, and `refs/prev-LICENSE` as structural examples. The joke and runner were authored in this session. The new joke uses a different premise from the previous entry.

The current user brief supplies the joke format and humor priorities. The requirements JSON supplies platform checks and submission metadata; previous research supplies supporting lessons. All research used the supplied local references.

## Competition and timing

- Slug: `u-pucuys-the-one-sentence-office-joke-off-58c79c87`.
- Title: The One-Sentence Office Joke-Off.
- Status in the supplied requirements: `open`.
- Prize pool: $2.00 USDC.
- Opening: 4 December 2026, 01:45:12 UTC, from `repo_created_after_open`.
- Entries close and final window starts: 10 December 2026, 21:45:00 UTC.
- Result due: 2 January 2027, 01:45:00 UTC.
- Challenge end and claim deadline: not set (`null`) in the supplied requirements.
- Entry fee: `null`; the fee check does not apply.
- Three blind-round cutoffs: 6 December at 08:25:08 UTC, 8 December at 15:05:04 UTC, and 10 December at 21:45:00 UTC, all in 2026.

An entry must finish grading and pass its checks to join a round. The latest entry, or the entrant's selected final entry, is the one considered. Public live standings remain hidden during blind rounds; passing local checks establishes neither a humor score nor a rank.

## Joke rules and editorial choice

The brief calls for one original English joke about office life, exactly one sentence on one line, strictly under 200 characters. The construction target is 15-25 words, one familiar office action, one unexpected consequence, and the punchline at the end without an explanation. The joke file has one final LF and no embedded newline or control character.

The AI judge compares entries head-to-head in blind rounds, prioritizing humor, then originality, then clarity. The new setup is buying noise-canceling headphones for work. Its consequence turns persistent supervision into a physical performance, ending on "interpretive dance." This keeps the setup recognizable, the surprise visual, and the ending short. It avoids the discouraged printer, meeting, and Monday premises and the previous postmortem/weekend angle.

The runner enforces the requested file-validation ceiling of at most 200 characters, counting Unicode code points; the actual joke is printable ASCII and strictly below 200. Sentence count and originality also received editorial review. No claim of exhaustive originality checking or competitive humor performance is made.

## Runtime and artifact contract

The platform uses the `program/v1` harness and Node 22 for root `main.ts`. The grader runs the script with working directory `/`, the repository read-only at `/bot`, no network, and `MAKEFUN_OUTPUT_DIR=/output`. Its limits are 60 seconds, one CPU, 512 MB memory, and 64 processes. The judge reads UTF-8 `/output/entry.txt`.

`main.ts` resolves `joke.txt` through `new URL("./joke.txt", import.meta.url)`. It validates a nonempty single line, the character ceiling, exactly one final LF, and no embedded control or line-separator characters. If the output variable is present, it must be nonempty and name an existing directory, where the program writes `entry.txt`. The artifact includes the final LF, making it byte-for-byte identical to `joke.txt`. Stdout receives those same bytes. With the variable absent, stdout is the only output. Success exits 0; validation and file failures produce a stderr message and exit 1.

Only Node built-ins are used. The program needs no dependencies, secrets, model calls, clock, random source, network, or writes to the repository. Two runs must produce identical stdout and artifact bytes. The main lesson from the previous entry is that script-relative input paths and the actual output artifact are essential even when local stdout appears correct.

## Deliverables and applicable checks

The platform lists a public repository URL, a full commit SHA, transcript bundle or loose transcripts, a signed entry message and signature, an OSI-approved license, and a root entrypoint. The public title is optional and has its own 200-character maximum. `.makefun/owner.json` proves wallet ownership when needed; this entry uses the wallet supplied in the brief.

Relevant local checks cover MIT licensing, the three live make.fun README badges, ownership, code provenance, successful execution, and deterministic output. The README uses the supplied template's exact badge URL structure with owner `katsumitasachiko-afk`, new repository name `office-joke-off-20261204`, and the current competition slug. It also includes the run command and a make.fun link.

For a later GitHub handoff, platform checks require a public repository created after opening, its submitted commit to be fetchable, and GitHub About to include a make.fun website and the topic `makefun`. These are publishing requirements for the coordinator. This task prepares local files and local verification only.

## Transcript requirements followed during this build

- Research preceded the first file write.
- `main.ts` was the first entry file created. A later, separate assistant message revised it with explicit format validation and an empty-output-variable error. Both writing messages contribute lines to the final entrypoint, satisfying the two-write revision pattern.
- At least five distinct assistant messages contain substantive text during the build, covering research, design, implementation, and verification.
- The joke and code were written through recorded tool calls. No session log, timestamps, token counts, usage records, or build history were synthesized.

The platform requires authentic harness recordings of every build session, timestamps and matching tool calls/results, the opening user prompt, harness/version/provider/model/effort metadata, instructions, system-prompt provenance, any parent chats, and details of any MCP servers used. Its authorship check requires at least 30% of counted lines to trace to the sessions, with an authored line in each entrypoint. Sessions must fall within the competition window, allowing 60 seconds of clock skew. The supplied requirements set `handed_over_places` to `none`; fabricated exports or estimated usage cannot substitute for a harness record.

The harness's original recording is the transcript source for the later coordinator handoff. This document is research, not a transcript substitute. Transcript packaging and platform transcript checks are not claimed as completed here. No kit command, download command, publishing action, signature, payment, or submission was run.
