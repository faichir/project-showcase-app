import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";

function AddProductPage({ onAdd }) {
  const navigate = useNavigate();

  const handleAdd = (newProduct) => {
    onAdd(newProduct).then(() => navigate("/products"));
  };

  return (
    <div className="admin-container">
      <h2>Admin Portal</h2>
      <p>Add a new product</p>
      <ProductForm onAdd={handleAdd} />
    </div>
  );
}

export default AddProductPage;