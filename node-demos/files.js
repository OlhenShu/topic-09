import { writeFile, appendFile, readFile, mkdir, readdir, rm }
  from "node:fs/promises";

await mkdir("logs", { recursive: true });
await writeFile("logs/app.log", "start\n");
await appendFile("logs/app.log", "request /api\n");

const text = await readFile("logs/app.log", "utf8");
console.log(text.trim().split("\n"));
console.log(await readdir("logs"));

await rm("logs", { recursive: true });
