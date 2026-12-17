import { useEffect, useState } from "react";

async function searchProducts(query, signal) {
  const params = new URLSearchParams({ q: query });
  const res = await fetch(`/api/products?${params}`, { signal });
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json();
}

export default function ProductSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    searchProducts(query, controller.signal)
      .then((data) => setResults(data))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setResults([]);
        setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [query]);

  return (
    <section>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products"
      />
      {loading && <p>Searching…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && results.length === 0 && (
        <p>Nothing found</p>
      )}
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.title} – ${p.price}</li>
        ))}
      </ul>
    </section>
  );
}
