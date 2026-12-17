import { readFileSync, writeFileSync } from "node:fs";

writeFileSync("note.txt", "Hello from the disk");

console.log("1. Start");
const text = readFileSync("note.txt", "utf8");
console.log("2. File:", text);
console.log("3. End");
