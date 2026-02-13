import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.png";
import { setSearchQuery, clearSearch } from "../redux/searchSlice";

const Navbar = () => {
  const items = useSelector(state => state.cart.items);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  const searchQuery = useSelector(state => state.search.query);
  const dispatch = useDispatch();

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-bold border-b-2 border-yellow-400"
      : "hover:text-yellow-300";

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">

        {/* TOP ROW */}
        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="ShopNow Logo"
              className="w-12 h-12 object-contain"
            />
            <h1 className="text-lg font-bold">
              <span className="text-purple-500">Apna</span> Mart
            </h1>
          </div>

          {/* SEARCH */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="px-3 py-1 rounded text-black w-full sm:w-64"
            />
            {searchQuery && (
              <button
                onClick={() => dispatch(clearSearch())}
                className="text-yellow-400"
              >
                ✕
              </button>
            )}
          </div>

          {/* LINKS */}
          <div className="flex items-center gap-6 text-sm">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/products" className={linkClass}>Products</NavLink>
            <NavLink to="/cart" className={linkClass}>
              Cart ({count})
            </NavLink>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
