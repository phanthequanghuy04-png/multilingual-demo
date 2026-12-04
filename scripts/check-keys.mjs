// Checks that messages/en.json and messages/vi.json have identical key sets.
// Usage: npm run check-keys  (exit 1 on any mismatch)
import { readFileSync } from "node:fs";

function flatten(obj, prefix = "") {
  const out = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object") out.push(...flatten(value, path));
    else out.push(path);
  }
  return out.sort();
}

const en = JSON.parse(readFileSync("messages/en.json", "utf8"));
const vi = JSON.parse(readFileSync("messages/vi.json", "utf8"));

const enKeys = flatten(en);
const viKeys = flatten(vi);
const missingInVi = enKeys.filter((k) => !viKeys.includes(k));
const missingInEn = viKeys.filter((k) => !enKeys.includes(k));

if (missingInVi.length === 0 && missingInEn.length === 0) {
  console.log(`OK: ${enKeys.length} keys identical in en.json and vi.json`);
  process.exit(0);
}
if (missingInVi.length) console.error("Missing in vi.json:", missingInVi);
if (missingInEn.length) console.error("Missing in en.json:", missingInEn);
process.exit(1);
