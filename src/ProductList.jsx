import { useEffect, useState } from "react";

async function fetchProducts() {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">Error: {error}</p>;
  if (products.length === 0) return <p>No products yet</p>;

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>{p.title} – ${p.price}</li>
      ))}
    </ul>
  );
}
