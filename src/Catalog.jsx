import { useEffect, useState } from "react";
import AddProduct from "./AddProduct.jsx";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <AddProduct
        onAdded={(product) => setProducts((list) => [...list, product])}
      />
      {error && <p role="alert">Error: {error}</p>}
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.title} – ${p.price}</li>
        ))}
      </ul>
    </section>
  );
}
