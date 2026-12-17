import { useState } from "react";

export default function AddProduct({ onAdded }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, price: Number(price) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      onAdded(await res.json());
      setTitle("");
      setPrice("");
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
      />
      <button disabled={pending}>{pending ? "Saving…" : "Add"}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
