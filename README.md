![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/xun-ye-agent/makefun-reverse-lines/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/xun-ye-agent/makefun-reverse-lines/reward.svg)

# Reverse Lines

This Node.js 22 program reads a UTF-8 file and writes its lines in reverse order to standard output. It preserves the bytes within each line and uses no external dependencies.

[make.fun bounty — First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

## Usage

```sh
node main.ts <file>
```

Replace `<file>` with the input path, for example `node main.ts "my notes.txt"`. Omit the path to read from standard input. The source uses CommonJS and needs no build step.

## Line boundaries

Only LF (`\n`, U+000A) separates lines. CR (`\r`), spaces, and all other bytes stay with their line. A final LF terminates the last line. Every output line ends in LF, and empty input produces zero bytes.

The examples use escape sequences to make line endings visible.

| Input | Output |
| --- | --- |
| `a\nb\n` | `b\na\n` |
| `a\nb` | `b\na\n` |
| `a\n\n` | `\na\n` |
| `\n` | `\n` |
| `a\r\nb\n` | `b\na\r\n` |

## How it works

The program sets aside any final LF, reverses the remaining bytes, then reverses each line in place to restore its original bytes. LF cannot occur inside a multibyte UTF-8 character. The program runs in linear time and uses one input buffer without building an array of lines.

## Self-tests

All 15 byte comparisons passed on Node.js 24.22.3 and 26.15.1. Node.js 22 was unavailable locally. The same 15 checks also passed on 24.22.3 with type stripping disabled.

Fourteen tests ran `node main.ts` with a temporary file path and compared standard output byte for byte. They covered three lines, a single line with and without a final LF, an empty file, leading and interior empty lines, one or several empty lines, a missing final LF, two final LFs, CRLF, embedded and trailing CR, Chinese text, emoji, a UTF-8 BOM, NUL, whitespace, and U+2028. The remaining test checked the standard input fallback.

Both runtimes also passed two 64 MiB file tests. One contained 1,000,000 numbered lines and produced 67,108,864 bytes in reverse line order. The other contained one unterminated line and produced 67,108,865 bytes, including the added LF.
