import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const FILE = join(import.meta.dirname, "products.json");

async function loadProducts() {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function saveProducts(products) {
  await writeFile(FILE, JSON.stringify(products, null, 2) + "\n");
}

async function readJson(req) {
  let body = "";
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function isValid(p) {
  return typeof p.title === "string" && p.title.trim() !== ""
    && typeof p.price === "number" && p.price >= 0;
}

async function handle(req, res) {
  const url = new URL(req.url, "http://localhost");
  console.log(req.method, url.pathname + url.search);

  if (url.pathname !== "/api/products") {
    return sendJson(res, 404, { error: "Not found" });
  }

  if (req.method === "GET") {
    const q = (url.searchParams.get("q") ?? "").toLowerCase();
    const products = await loadProducts();
    const found = products.filter((p) =>
      p.title.toLowerCase().includes(q));
    if (process.env.DEMO_DELAY === "1") {
      const wait = Math.max(40, 700 - q.length * 150);
      await new Promise((resolve) => setTimeout(resolve, wait));
      if (res.destroyed) return;
    }
    return sendJson(res, 200, found);
  }

  if (req.method === "POST") {
    let input;
    try {
      input = await readJson(req);
    } catch {
      return sendJson(res, 400, { error: "Invalid JSON" });
    }
    if (!isValid(input)) {
      return sendJson(res, 400, { error: "title and price required" });
    }
    const products = await loadProducts();
    const id = Math.max(0, ...products.map((p) => p.id)) + 1;
    const product = { id, title: input.title.trim(), price: input.price };
    products.push(product);
    await saveProducts(products);
    return sendJson(res, 201, product);
  }

  sendJson(res, 405, { error: "Method not allowed" });
}

const server = createServer((req, res) => {
handle(req, res).catch((err) => {
    if (res.writableEnded || res.destroyed) return;
    console.error(err);
    sendJson(res, 500, { error: "Server error" });
  });
});
/*
function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}*/

server.listen(3000, () => console.log("http://localhost:3000"));
