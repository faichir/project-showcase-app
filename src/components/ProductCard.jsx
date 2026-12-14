import { useState } from "react";

function ProductCard({ product, onUpdateProduct, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ ...product });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onUpdateProduct(product.id, { ...form, price: Number(form.price) });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="product-card">
        <input name="name" value={form.name} onChange={handleChange} />
        <input name="description" value={form.description} onChange={handleChange} />
        <input name="origin" value={form.origin} onChange={handleChange} />
        <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
        <div className="card-actions">
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Origin: {product.origin}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <div className="card-actions">
        <button onClick={() => setIsEditing(true)}>Edit Product</button>
        <button className="delete-btn" onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  );
}

export default ProductCard;