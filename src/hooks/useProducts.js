import { useState, useEffect } from "react";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const addProduct = (newProduct) => {
    return fetch("http://localhost:3000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((saved) => setProducts([...products, saved]));
  };

  const updatePrice = (id, newPrice) => {
    return fetch(`http://localhost:3000/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: Number(newPrice) }),
    })
      .then((res) => res.json())
      .then((updated) =>
        setProducts(products.map((p) => (p.id === id ? updated : p)))
      );
  };

  const updateProduct = (id, updatedFields) => {
    return fetch(`http://localhost:3000/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...updatedFields, price: Number(updatedFields.price) }),
    })
      .then((res) => res.json())
      .then((updated) =>
        setProducts(products.map((p) => (p.id === id ? updated : p)))
      );
  };

  const deleteProduct = (id) => {
    return fetch(`http://localhost:3000/products/${id}`, {
      method: "DELETE",
    }).then(() => setProducts(products.filter((p) => p.id !== id)));
  };

  return { products, loading, addProduct, updatePrice, updateProduct, deleteProduct };
}