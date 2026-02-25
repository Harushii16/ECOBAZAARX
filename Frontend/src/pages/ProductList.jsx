import React, { useState } from "react";
import productsData from "../data/Products";
import ProductCard from "../components/ProductCard";
import "../styles/styles.css";

const ProductList = () => {
  const [products] = useState(productsData);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products based on search input
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-page">
      <h2 className="products-title">Eco Friendly Products</h2>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search eco products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Products Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%", color: "white" }}>
            No products found.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductList;