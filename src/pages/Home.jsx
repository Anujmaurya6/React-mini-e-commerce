import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts([
      { id: 1, name: "Wireless Headphones", price: 1999, img: "https://images.unsplash.com/photo-1512499617640-c2f999098b88?w=500" },
      { id: 2, name: "Smart Watch", price: 2999, img: "https://images.unsplash.com/photo-1511732351157-1865efcb7b7b?w=500" },
      { id: 3, name: "Mechanical Keyboard", price: 2499, img: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=500" },
      { id: 4, name: "Bluetooth Speaker", price: 1799, img: "https://images.unsplash.com/photo-1506812574058-fc75fa93fead?w=500" },
    ]);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">🔥 Featured Products</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <motion.div key={p.id} whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}>
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
