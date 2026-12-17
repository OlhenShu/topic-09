import { readFile } from "node:fs/promises";

async function readConfig(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") {
      return { theme: "light" };
    }
    throw err;
  }
}

console.log(await readConfig("missing.json"));
