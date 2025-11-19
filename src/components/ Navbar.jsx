import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const count = useSelector((s) =>
    s.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  return (
    <nav className=" shadow p-4 flex justify-between ml-20 bg-amber-400">
      <Link to="/" className="font-bold text-xl text-black">
        TECHSURVI
      </Link>

      <Link to="/cart" className="font-medium">
        Cart ({count})
      </Link>
    </nav>
  );
}
