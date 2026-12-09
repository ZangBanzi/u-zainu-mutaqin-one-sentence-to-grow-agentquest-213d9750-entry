// One Sentence to Grow AgentQuest
// A make.fun entry: writes the entry line to /output/entry.txt (the gate reads it there).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The growth mechanic in one sentence: a streak that accumulates
// visible, tradable value — the shard is worthless alone, the forged
// badge is a flex, and day six is the day nobody dares to skip.
const LINE = "Make every daily check-in mint one badge shard and let seven shards forge a tradable badge, so a week of showing up literally builds the collection players flex — and nobody wants to break a streak that is one day from a forge.";

// The gate accepts 1 to 240 characters; fail loudly here rather than
// writing an entry the checker would reject.
if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1..240 limit`);
}

// Write the single line to the output directory, and report its
// character count so a human running the program sees it is in bounds.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
process.stdout.write('wrote entry.txt (' + [...LINE].length + ' chars)\n');
