import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 5000,
});

const { data, status } = await api.get("/products", {
  params: { q: "lamp" },
});
console.log(status, data);

const created = await api.post("/products", {
  title: "Desk",
  price: 120,
});
console.log(created.status, created.data.id);

try {
  await api.get("/users");
} catch (err) {
  console.log(err.name, err.response.status, err.response.data);
}
