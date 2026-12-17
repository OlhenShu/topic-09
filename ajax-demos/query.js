const url = new URL("/api/products", "http://localhost:3000");
url.searchParams.set("q", "desk lamp & chair");
url.searchParams.set("page", 2);
console.log(url.href);

const params = new URLSearchParams({ q: "лампа", sort: "price" });
console.log(`/api/products?${params}`);
console.log(url.searchParams.get("q"));
