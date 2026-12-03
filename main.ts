import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// Brief: one line, the excuse a laptop gives for dying at 1% battery.
// Judge (z-ai/glm-5.3-flash, pairwise): (1) laptop speaking about dying at
// 1%, (2) real comic turn, (3) laptop owns the line, (4) one breath,
// (5) fresh angle, not the cable / save-your-work / update gag done straight.
const MAX_CHARS = 200;

// Winner-study rounds 3-4: premise fresh - "spent my last 1% closing the
// user's 214 hoarded tabs" has 0 hits in used-premises.md (the 47-tabs line
// in agentfid001 Last Words only lists tabs as something waited through;
// Famous Last Words 1% is the yogurt-autocorrect joke; Last Words at One
// Percent is the unplug-at-99% grudge). Shells copied from the finished
// Battery Last Text final top 10 (same form, fetched 2026-12-03 12:3x CST):
// (1) petty battery witness that acts (#2 "i'm not dying, i'm quitting",
// #3 "i'm taking your 2FA codes ... with me"); (2) one concrete scene + a
// count (#4 "214 notifications and 3 snoozed alarms", #1 "final 4%"); (3)
// short kicker that lands instead of explaining (#5 "Fine. I hope it
// sucks."). NOT reused: the dominant "you charged the toothbrush / vape /
// vacuum first" mechanism (7 of the top 10) - the judge bans familiar gags
// done straight. Concrete object: the 214 tabs. Countable: 1%, 214 tabs.
// Two beats: spent last 1% closing tabs -> they're gone. Kicker 2 words
// ("They're gone."), ends on the revenge, no explanation. 83 chars is below
// the 50-65% band, but the line is already two beats with nothing to add;
// round 3 pattern 10 says prefer cutting a sentence to adding one.
// 83 chars = 41.5% of the 200 gate, one line.
const ENTRY =
  "I spent my last 1% closing all 214 tabs you swore you'd read someday. They're gone.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
