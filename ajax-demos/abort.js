import { createServer } from "node:http";

const server = createServer((req, res) => {
  setTimeout(() => res.end("[]"), 1000);
}).listen(3000);

const url = "http://localhost:3000/api/slow";

const controller = new AbortController();
const pending = fetch(url, { signal: controller.signal });
controller.abort();
try {
  await pending;
} catch (err) {
  console.log(err.name);
}

try {
  await fetch(url, { signal: AbortSignal.timeout(200) });
} catch (err) {
  console.log(err.name);
}

server.close();
server.closeAllConnections();
