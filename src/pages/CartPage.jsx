import React from "react";

import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

export default function Cart() {
  const { items } = useSelector((s) => s.cart);
  const dispatch = useDispatch();

  if (items.length === 0)
    return <p className="text-center mt-10">Your cart is empty</p>;

  return (
    <div className="max-w-2xl mx-auto">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white p-4 rounded shadow flex items-center mb-4"
        >
          <img src={item.image} className="h-16" alt="" />

          <div className="ml-4 flex-1 justify-center items-center">
            <p className="font-semibold">{item.title}</p>
            <p>Quantity: {item.qty}</p>
            <p>₹ {item.price}</p>
          </div>

          <button
            className="text-red-500"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
