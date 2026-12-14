import { useState } from "react";

function ProductCard({ product, onUpdatePrice, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newPrice, setNewPrice] = useState(product.price);

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Origin: {product.origin}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>

      {isEditing ? (
        <div className="card-actions">
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
          />
          <button onClick={() => { onUpdatePrice(product.id, newPrice); setIsEditing(false); }}>
            Save
          </button>
        </div>
      ) : (
        <div className="card-actions">
          <button onClick={() => setIsEditing(true)}>Edit Price</button>
          <button className="delete-btn" onClick={() => onDelete(product.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;