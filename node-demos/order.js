import { readFile } from "node:fs/promises";
import { writeFileSync } from "node:fs";

writeFileSync("a.txt", "A");

console.log("start");
readFile("a.txt", "utf8").then((t) => console.log("file", t));
Promise.resolve().then(() => console.log("promise"));
console.log("end");
