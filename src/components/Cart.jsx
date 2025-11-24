import React from "react";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { cartState, cartDispatch } = useAuth();

  const total = cartState.cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="card p-6 max-w-lg mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-3">🛍️ Your Cart</h2>
      {cartState.cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cartState.cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b pb-2">
              <span>{item.name}</span>
              <div className="flex gap-2 items-center">
                <span>₹{item.price}</span>
                <button
                  className="text-red-500 text-sm"
                  onClick={() => cartDispatch({ type: "REMOVE_FROM_CART", payload: item })}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-3 flex justify-between font-semibold">
            <span>Total:</span>
            <span>₹{total}</span>
          </div>
          <button className="btn-primary mt-4 w-full">Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
