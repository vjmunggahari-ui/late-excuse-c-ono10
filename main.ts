// A tiny standalone script that drops one line into place.

const fs = require("node:fs");
const path = require("node:path");

const folder = "/output";
const destination = path.join(folder, "entry.txt");

const line =
  "Sorry I'm late — I arrived early, walked into the wrong meeting, and took notes for ten minutes before anyone asked who I was.";

function tallySymbols(value) {
  return Array.from(value).length;
}

function looksBlank(value) {
  return value.trim().length === 0;
}

function checkLine(value) {
  const amount = tallySymbols(value);

  if (amount < 1) {
    throw new Error("nothing to save");
  }

  if (amount > 200) {
    throw new Error("that runs too long");
  }

  if (looksBlank(value)) {
    throw new Error("blank lines do not count");
  }

  return value;
}

function prepareFolder() {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
}

function confirmSaved(expected) {
  const seen = fs.readFileSync(destination, "utf8");

  if (seen !== expected) {
    throw new Error("saved copy differs from the original");
  }
}

function main() {
  const ready = checkLine(line);
  prepareFolder();
  fs.writeFileSync(destination, ready, "utf8");
  confirmSaved(ready);
}

main();
