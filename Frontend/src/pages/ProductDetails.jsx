import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/Products";
import "../styles/styles.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className="details-page">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="details-card">

        <img src={product.image} alt={product.name} />

        <h2>{product.name}</h2>

        <p className="price">₹ {product.price}</p>

        <div className="carbon-section">
          <h3>🌍 Carbon Impact Analysis</h3>
          <p><strong>Carbon Footprint:</strong> {product.carbonFootprint} CO₂e/kg</p>
          <p>{product.carbonImpact}</p>
        </div>

        <div className="sustainability-section">
          <h3>♻ Sustainability Tip</h3>
          <p>{product.sustainabilityTip}</p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/products")}
        >
          Back to Products
        </button>

      </div>
    </div>
  );
};

export default ProductDetails;