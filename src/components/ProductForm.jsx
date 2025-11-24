import React, { useState } from "react";

const ProductForm = ({ onAdd }) => {
  const [form, setForm] = useState({ name: "", price: "", img: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = { ...form, id: Date.now() };
    onAdd(newProduct);
    setForm({ name: "", price: "", img: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        name="name"
        placeholder="Product name"
        value={form.name}
        onChange={handleChange}
        className="input"
      />
      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        className="input"
      />
      <input
        name="img"
        placeholder="Image URL"
        value={form.img}
        onChange={handleChange}
        className="input"
      />
      <button type="submit" className="btn-primary">Add</button>
    </form>
  );
};

export default ProductForm;
