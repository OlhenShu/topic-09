import { readFile, writeFileSync } from "node:fs";

writeFileSync("note.txt", "Hello from the disk");

console.log("1. Start");
readFile("note.txt", "utf8", (err, text) => {
  console.log("3. File:", text);
});
console.log("2. End");
