// Competition: "The Mosquito That Found You at 3 A.M.: One Line".
// Slug: u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46.
// Prize is $2 and entries close 2026-12-23T12:00:00Z.
// This is a Branch-B AI-judged text entry delivered as a small program.
// The program writes exactly one original funny line to /output/entry.txt.
// Gate: the output is UTF-8 text, between 1 and 100 characters long.
// Gate: the output is a single non-blank line with no second line.
// Gate: no explanation, no title inside the text, no wrapping quotes.
// The line must name all three required elements in one breath.
// Required element one: the time, given as a concrete clock reading.
// Required element two: a concrete place or detail in the room.
// Required element three: the specific spot on the body that was bitten.
// The line is spoken in first person by the mosquito itself.
// Judging weighs the three named elements and the mosquito voice first.
// After that, originality matters: a premise only this mosquito owns.
// Template lines that any mosquito could say on any night lose.
// Specificity, a real laugh, and a smug unbothered voice also count.
// Shorter often wins, so the line aims for roughly 80 to 99 characters.
// Detail choice: 3:04 a.m. is a concrete minute, not a vague hour.
// Detail choice: the fan quitting explains how the mosquito got close.
// Detail choice: an ankle hidden under the blanket is a specific target.
// The joke is that hiding the ankle made it feel like claimed property.
// The closing "Mine now." gives the mosquito its smug, unbothered voice.
// Determinism: the line is one fixed constant in this file.
// There is no randomness, no clock reading, and no network access.
// There is no user input, no environment lookup, and no file reading.
// Every run therefore produces byte-identical output.
// Validation runs before writing: length, blankness, and newlines.
// If validation fails, the program throws and writes nothing.
// On success it creates /output recursively, then writes the line.
// A single trailing newline terminates the file without adding a line.
// Revision: sharpened the bite spot from a plain ankle to the left ankle.
// Revision: left ankle is more specific and harder to mistake for a template.
// Revision: swapped "took" for "claimed" to sound smugger and more possessive.
// Revision: claimed also sets up "Mine now." as a property joke, not just a bite.
// Revision: dropped "your" before fan to tighten the rhythm without losing sense.
// Revision: kept "you hid" because the failed hiding place is the core laugh.
// Revision: time is still named concretely as 3:04 a.m. in the opening beat.
// Revision: room detail is still named: the fan quitting beside the bed.
// Revision: bite spot is still named plainly: the left ankle under the blanket.
// Revision: first-person mosquito voice stays explicit in "I claimed" and "Mine".
// Revision: the line remains one sentence pair on a single line, no quotes added.
// Revision: gate still holds: one non-blank line, between 1 and 100 characters.
// Revision: determinism still holds: one fixed constant, no input or randomness.
// Revision: runtime length, blankness, and newline checks below are unchanged.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:04 a.m. — fan quit, so I claimed the left ankle you hid under the blanket. Mine now.";

if (line.length < 1 || line.length > 100) {
  throw new Error(`entry length ${line.length} is outside 1-100 characters`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
