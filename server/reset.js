import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const products = [
  { id: 1, title: "Desk lamp", price: 35 },
  { id: 2, title: "Oak chair", price: 120 },
  { id: 3, title: "Notebook", price: 8 },
];

const file = join(import.meta.dirname, "products.json");
await writeFile(file, JSON.stringify(products, null, 2) + "\n");
console.log("products.json reset");
