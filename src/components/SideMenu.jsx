import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

const SideMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ x: -250, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-y-0 left-0 bg-white w-64 shadow-2xl z-50 flex flex-col"
    >
      <div className="flex justify-between items-center px-4 py-3 border-b">
        <h2 className="text-lg font-semibold text-brand-600">Dashboard</h2>
        <button onClick={onClose}><X /></button>
      </div>

      <div className="flex flex-col p-4 text-gray-700 gap-4">
        <Link to="/" onClick={onClose}>🏠 Home</Link>
        <Link to="/dashboard" onClick={onClose}>📊 Dashboard</Link>
        <Link to="/orders" onClick={onClose}>📦 Orders</Link>
        <Link to="/about" onClick={onClose}>ℹ️ About</Link>
        <Link to="/register" onClick={onClose}>🆕 Sign Up</Link>
      </div>
    </motion.div>
  );
};

export default SideMenu;
