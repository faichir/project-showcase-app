import { useState, useEffect } from "react";

const API = "https://project-showcase-app-2.onrender.com/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          console.log("FETCHED FROM SERVER:", data);
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("FETCH FAILED:", err);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function addProduct(product) {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const saved = await res.json();
    setProducts((prev) => [...prev, saved]);
  }

  async function updatePrice(id, newPrice) {
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: Number(newPrice) }),
    });
    const updated = await res.json();
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? updated : p))
    );
  }

  async function updateProduct(id, updatedFields) {
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields),
    });
    const updated = await res.json();
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? updated : p))
    );
  }

  async function deleteProduct(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return {
    products,
    loading,
    addProduct,
    updatePrice,
    updateProduct,
    deleteProduct,
  };
}