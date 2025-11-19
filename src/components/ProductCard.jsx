import React from "react";

import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductCard({ p }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white shadow-black shadow-lg p-4 rounded-2xl">
      <img
        src={p.image}
        className="h-40 mx-auto object-contain"
        alt={p.title}
      />

      <h3 className="mt-3 font-semibold">{p.title.slice(0, 25)}...</h3>
      <p className="text-sm text-gray-600">{p.category}</p>
      <h3 className="font-bold mt-2">₹ {p.price}</h3>

     <div className="flex justify-end items-center">
          <button
        onClick={() => dispatch(addToCart(p))}
        className="mt-3 w-30 bg-gray-700 text-white py-2 rounded-2xl"
      >
        Add to Cart
      </button>
     </div>
    </div>
  );
}
