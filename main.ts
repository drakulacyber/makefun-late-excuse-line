// Late Again: The One-Line Excuse-Off — make.fun one-liner entry.
//
// The program writes exactly one line: the excuse for being late again. The
// line is the whole entry; the program's only job is to print it, unchanged,
// to stdout.
//
// Brief cap: at most 140 characters. The program refuses to print anything
// longer, so a bad edit fails loudly instead of handing in an invalid line.

// The line (99 characters).
const LINE = "My bus left early, my phone died mid-map, and I ran the last two blocks in shoes built for sitting.";

const MAX_CHARS = 140;

if ([...LINE].length > MAX_CHARS) {
  process.stderr.write(`late excuse: line is ${[...LINE].length} chars, over the ${MAX_CHARS} cap\n`);
  process.exit(1);
}

process.stdout.write(LINE + "\n");

// Verified locally 9 Dec 2026: `node main.ts` run twice — both runs byte-identical,
// exit 0, stderr 0 bytes; stdout minus its one trailing newline is
// byte-identical to LINE (99 chars, cap 140).
