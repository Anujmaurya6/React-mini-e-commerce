import React, { createContext, useContext, useState, useReducer } from "react";
import { cartReducer } from "./CartReducer";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cartState, cartDispatch] = useReducer(cartReducer, { cart: [] });

  const login = (email) => setUser({ email });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, cartState, cartDispatch }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
