import { createServer } from "node:http";

const server = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const type = req.headers["content-type"];
  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ id: 7, ...JSON.parse(body), type }));
}).listen(3000);

const res = await fetch("http://localhost:3000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Desk", price: 120 }),
});
console.log(res.status, await res.json());

server.close();
