import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-gradient-to-r from-brand-600 to-brand-800 text-white mt-16 py-6">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center px-6">
      <p className="text-sm">© {new Date().getFullYear()} MiniStore. All Rights Reserved.</p>
      <div className="flex gap-6 text-sm mt-3 sm:mt-0">
        <Link to="/privacy" className="hover:text-gray-200">Privacy</Link>
        <Link to="/terms" className="hover:text-gray-200">Terms</Link>
        <Link to="/contact" className="hover:text-gray-200">Contact</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
