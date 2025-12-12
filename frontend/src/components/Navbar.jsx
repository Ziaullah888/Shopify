import { useState } from "react";
import { FiUser, FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "/" },
    { name: "Shop", to: "/products" },
    { name: "Cart", to: "/cart" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav className="w-full sticky top-0 bg-white z-50 shadow">
      <div className="flex items-center justify-between px-6 max-w-[1300px] mx-auto">
        {/* Logo */}
        <div className="text-2xl font-semibold">
          <img
            src="/logo/logos.jpg"
            alt="logo"
            className="h-18 w-auto object-contain cursor-pointer"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-medium ${
                  isActive
                    ? "text-black border-b-2 border-black"
                    : "text-gray-700 hover:text-black"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </ul>

        {/* Desktop Search + Icons */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search furniture..."
              className="bg-transparent outline-none px-2"
            />
          </div>

          <div>
            <Link to={"/login"}>
              <FiUser className="text-xl cursor-pointer" />
            </Link>
          </div>
          <div>
            <Link to={"/cart"}>
              <FiShoppingCart className="text-xl cursor-pointer" />
            </Link>
          </div>
        </div>

        {/* Mobile Icons */}
        <div className="flex md:hidden items-center gap-3 mr-3">
          <div>
            <Link to={"/login"}>
              <FiUser className="text-xl cursor-pointer" />
            </Link>
          </div>
          <div>
            <Link to={"/cart"}>
              <FiShoppingCart className="text-xl cursor-pointer" />
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow transition-all ${
          mobileOpen ? "h-auto py-4 px-6" : "h-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-medium ${
                  isActive
                    ? "text-black border-b-2 border-black"
                    : "text-gray-700"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* Mobile Search */}
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 mt-4">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 w-full"
            />
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
