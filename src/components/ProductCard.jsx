import React from "react";
import { useAuth } from "../context/AuthContext";

const ProductCard = ({ product }) => {
  const { cartDispatch } = useAuth();

  return (
    <div className="card p-4 flex flex-col gap-2 hover:shadow-md transition border border-gray-200">
      <img
        src={product.img}
        alt={product.name}
        className="rounded-xl object-cover h-48 w-full"
      />
      <h2 className="font-semibold text-lg mt-2">{product.name}</h2>
      <p className="text-gray-600 mb-2">₹ {product.price}</p>
      <button
        onClick={() => cartDispatch({ type: 'ADD_TO_CART', payload: product })}
        className="btn-primary w-full"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
