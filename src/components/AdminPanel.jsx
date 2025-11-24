import React, { useState, useEffect } from "react";
import ProductForm from "./ProductForm";
import { motion } from "framer-motion";

const AdminPanel = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(saved);
  }, []);

  const handleAdd = (product) => {
    const newProducts = [...products, product];
    setProducts(newProducts);
    localStorage.setItem("products", JSON.stringify(newProducts));
  };

  const handleDelete = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  return (
    <motion.div
      className="card p-6 mt-10"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h2 className="text-xl font-semibold mb-4">👨‍💼 Admin Panel</h2>
      <ProductForm onAdd={handleAdd} />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {products.map((p) => (
          <div key={p.id} className="card p-3">
            <img src={p.img} alt={p.name} className="rounded-xl" />
            <h3 className="font-semibold mt-2">{p.name}</h3>
            <p>₹{p.price}</p>
            <button
              className="btn-ghost mt-2 text-red-600"
              onClick={() => handleDelete(p.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AdminPanel;
