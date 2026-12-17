import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
}).listen(3000);

try {
  const res = await fetch("http://localhost:3000/api/missing");
  console.log("resolved:", res.status, res.ok);
} catch (err) {
  console.log("rejected:", err.message);
}

try {
  await fetch("http://localhost:3999/api/products");
  console.log("resolved");
} catch (err) {
  console.log("rejected:", err.name);
}

server.close();
