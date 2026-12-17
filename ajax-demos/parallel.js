import { createServer } from "node:http";

const server = createServer((req, res) => {
  const data = { "/api/user": { name: "Ann" }, "/api/cart": [1, 2] };
  setTimeout(() => res.end(JSON.stringify(data[req.url])), 300);
}).listen(3000);

const base = "http://localhost:3000";
const started = Date.now();
const [user, cart] = await Promise.all([
  fetch(`${base}/api/user`).then((r) => r.json()),
  fetch(`${base}/api/cart`).then((r) => r.json()),
]);
const ms = Date.now() - started;
console.log(user.name, cart.length, ms < 550 ? "parallel" : "serial");

server.close();
