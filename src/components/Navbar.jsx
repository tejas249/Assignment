import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartCount = useSelector((s) =>
    s.cart.items.reduce((t, i) => t + i.qty, 0)
  );

  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">SimpleStore</Link>
      <Link to="/cart" className="font-medium">
        Cart ({cartCount})
      </Link>
    </nav>
  );
}
