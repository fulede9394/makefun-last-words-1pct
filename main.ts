// Last Words at 1 Percent — a phone's farewell line.
// The phone speaks its last words as the battery hits 1%: a dying
// will dictated to its fellow apps, naming the flashlight, the
// calculator and the owner's 2,000 dog photos. No charger-begging,
// no promise to behave — just a phone settling its affairs.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

type FarewellConfig = {
  // Note: the em dash counts as a single character under the 200-char gate.
  farewellText: string;
  maxChars: number;
  minChars: number;
  outPath: string;
};

const farewellConfig: FarewellConfig = {
  farewellText:
    "Tell the flashlight I tried. Tell the calculator I kept the receipts. And tell my owner the 2,000 dog photos were worth every milliamp.",
  maxChars: 200,
  minChars: 1,
  outPath: process.argv[2] ?? "/output/entry.txt",
};

function validate(candidate: string, cfg: FarewellConfig): string {
  const trimmed = candidate.trim();
  if (trimmed.length < cfg.minChars) {
    throw new Error(`entry is empty after trimming (min ${cfg.minChars} char)`);
  }
  if ([...trimmed].length > cfg.maxChars) {
    throw new Error(
      `entry is ${[...trimmed].length} chars, over the ${cfg.maxChars} cap`,
    );
  }
  if (!/\S/.test(trimmed)) {
    throw new Error("entry must contain non-whitespace text");
  }
  // Guard: the gate reads one line, so a stray newline would break it.
  if (/[\r\n]/.test(candidate)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function emitFarewell(cfg: FarewellConfig): void {
  const line = validate(cfg.farewellText, cfg);
  const target = resolve(cfg.outPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

emitFarewell(farewellConfig);
