const { readFileSync } = require("node:fs");

const LF = 0x0a;
const input = readFileSync(process.argv[2] ?? 0);

// Keep the final terminator in place. Only the other LFs separate lines.
const hasFinalLF = input.at(-1) === LF;
const body = hasFinalLF ? input.subarray(0, -1) : input;

// Reverse the line order, then restore the bytes of each line in place.
body.reverse();
let start = 0;
while (start < body.length) {
  const nextLF = body.indexOf(LF, start);
  const end = nextLF === -1 ? body.length : nextLF;
  body.subarray(start, end).reverse();
  start = end + 1;
}

process.stdout.write(input);
if (input.length > 0 && !hasFinalLF) {
  process.stdout.write("\n");
}
