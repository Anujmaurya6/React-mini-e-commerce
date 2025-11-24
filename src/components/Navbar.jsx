import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, UserCircle, LogOut, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import SideMenu from "./SideMenu";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-lg">
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button onClick={() => setMenuOpen(true)}>
              <Menu size={28} className="hover:text-gray-200" />
            </button>
            <Link to="/" className="text-3xl font-bold tracking-wide hover:text-gray-200 transition">
              MiniStore
            </Link>
          </div>

          {/* Right */}
          <div className="flex items-center gap-6">
            <ShoppingCart
              className="cursor-pointer hover:text-gray-200"
              size={26}
              onClick={() => navigate("/orders")}
            />
            {user ? (
              <>
                <span className="hidden sm:block font-semibold">{user.email}</span>
                <button
                  onClick={logout}
                  className="bg-white text-brand-700 px-3 py-1 rounded-xl flex items-center gap-2 hover:bg-gray-100 transition"
                >
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="bg-white text-brand-700 px-3 py-1 rounded-xl flex items-center gap-2 hover:bg-gray-100 transition"
              >
                <UserCircle size={18} /> Login
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Sidebar Menu */}
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;
