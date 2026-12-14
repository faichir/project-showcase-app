import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import AddProductPage from "./pages/AddProductPage";
import { useProducts } from "./hooks/useProducts";
import "./App.css";

function App() {
  const { products, loading, addProduct, updatePrice, deleteProduct } = useProducts();

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage products={products} loading={loading} onUpdatePrice={updatePrice} onDelete={deleteProduct} />} />
        <Route path="/add-product" element={<AddProductPage onAdd={addProduct} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;