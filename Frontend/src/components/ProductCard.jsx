import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p><strong>₹ {product.price}</strong></p>

      <p>Carbon: {product.carbonFootprint} CO₂e/kg</p>

      <span className={`badge badge-${product.ecoRating}`}>
        Eco Rating: {product.ecoRating}
      </span>

<Link to={`/products/${product.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
};

export default ProductCard;