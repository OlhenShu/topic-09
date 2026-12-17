import { createServer } from "node:http";

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

async function requestJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new HttpError(res.status, `HTTP ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

const server = createServer((req, res) => {
  const ok = req.url === "/api/products";
  res.writeHead(ok ? 200 : 404, { "Content-Type": "application/json" });
  res.end(ok ? "[1, 2, 3]" : '{"error":"Not found"}');
}).listen(3000);

console.log(await requestJson("http://localhost:3000/api/products"));
try {
  await requestJson("http://localhost:3000/api/users");
} catch (err) {
  console.log(err.name, err.status, err.message);
}

server.close();
