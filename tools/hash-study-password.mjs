// Prints the hash to paste into src/content/locked-studies.ts.
// Usage: node tools/hash-study-password.mjs "the password"
import { createHash } from "node:crypto";

const SALT = "fracazo-study:"; // keep in step with studyPasswordSalt

const password = process.argv[2];
if (!password) {
  console.error('Usage: node tools/hash-study-password.mjs "the password"');
  process.exit(1);
}
console.log(createHash("sha256").update(SALT + password).digest("hex"));
