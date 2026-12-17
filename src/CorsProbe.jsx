import { useState } from "react";

export default function CorsProbe() {
  const [message, setMessage] = useState("Натисніть кнопку.");

  async function loadDirect() {
    setMessage("Запит…");
    try {
      const res = await fetch("http://localhost:3000/api/products");
      setMessage(`Прочитано: HTTP ${res.status}`);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <section>
      <button type="button" onClick={loadDirect}>
        Запит на localhost:3000
      </button>
      <p role="alert">{message}</p>
    </section>
  );
}
