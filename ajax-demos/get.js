import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify([{ id: 1, title: "Desk lamp" }]));
}).listen(3000);

const response = await fetch("http://localhost:3000/api/products");
console.log(response.status, response.ok);
console.log(response.headers.get("content-type"));

const products = await response.json();
console.log(products[0].title);

server.close();
