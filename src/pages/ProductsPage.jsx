import { useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard";

function ProductsPage({ products, loading, onUpdatePrice, onDelete }) {
  const [search, setSearch] = useState("");
  const [selectedOrigin, setSelectedOrigin] = useState("");

  if (loading) return <p className="loading">Loading...</p>;

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.origin.toLowerCase().includes(search.toLowerCase());
    const matchesOrigin = selectedOrigin === "" || p.origin === selectedOrigin;
    return matchesSearch && matchesOrigin;
  });

  return (
    <div className="shop-layout">
      <FilterSidebar
        search={search}
        setSearch={setSearch}
        selectedOrigin={selectedOrigin}
        setSelectedOrigin={setSelectedOrigin}
      />
      <div className="products-section">
        <h2>Shop</h2>
        <p>{filtered.length} products found</p>
        <div className="products-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onUpdatePrice={onUpdatePrice} onDelete={onDelete} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;