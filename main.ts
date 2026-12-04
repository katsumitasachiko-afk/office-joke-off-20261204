import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

try {
  const source = readFileSync(new URL("./joke.txt", import.meta.url), "utf8");
  const joke = source.slice(0, -1);

  if (
    !source.endsWith("\n") ||
    joke.trim().length === 0 ||
    [...joke].length > 200 ||
    /[\p{Cc}\p{Cf}\u2028\u2029]/u.test(joke)
  ) {
    throw new Error(
      "joke.txt must contain one nonempty line of at most 200 characters, no embedded controls, and exactly one final LF.",
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR is set but empty; supply an existing output directory.");
    }

    writeFileSync(join(outputDirectory, "entry.txt"), source, "utf8");
  }

  process.stdout.write(source);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the office joke: ${detail}\n`);
  process.exitCode = 1;
}
