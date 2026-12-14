import { useState } from "react";

function ProductForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", description: "", origin: "", price: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...form, price: Number(form.price) });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input name="name" placeholder="Coffee Name" value={form.name} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Description</label>
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Origin</label>
        <input name="origin" placeholder="Origin" value={form.origin} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Price</label>
        <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={handleChange} required />
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default ProductForm;