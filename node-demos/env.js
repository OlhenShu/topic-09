const port = Number(process.env.PORT ?? 3000);
const mode = process.env.NODE_ENV ?? "development";

console.log(`Port: ${port}, mode: ${mode}`);
console.log("Args:", process.argv.length >= 2);
console.log("Node:", typeof process.version);
