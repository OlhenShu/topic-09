import { createServer } from "node:http";

const todos = [
  { id: 1, title: "Learn Node.js", done: true },
  { id: 2, title: "Learn AJAX", done: false },
];

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/api/todos") {
    const done = url.searchParams.get("done");
    const list = done === null
      ? todos
      : todos.filter((t) => String(t.done) === done);
    return sendJson(res, 200, list);
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(3000, () => {
  console.log("http://localhost:3000");
});
