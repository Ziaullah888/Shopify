import { useState } from "react";
// import { FiUser, FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
// import { NavLink } from "react-router-dom";
// import { Link } from "react-router-dom";
// const Navbar = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const navItems = [
//     { name: "Home", to: "/" },
//     { name: "Shop", to: "/products" },
//     { name: "Cart", to: "/cart" },
//     { name: "Contact", to: "/contact" },
//     { name: "login", to: "/Login" },
//   ];

//   return (
    // <nav className="w-full sticky top-0 bg-white z-50 shadow">
    //   <div className="flex items-center justify-between px-6 max-w-[1300px] mx-auto">
    //     {/* Logo */}
    //     <div className="text-2xl font-semibold">
    //       <img
    //         src="/logo/logos.jpg"
    //         alt="logo"
    //         className="h-18 w-auto object-contain cursor-pointer"
    //       />
    //     </div>

    //     {/* Desktop Menu */}
    //     <ul className="hidden md:flex gap-8">
    //       {navItems.map((item) => (
    //         <NavLink
    //           key={item.to}
    //           to={item.to}
    //           className={({ isActive }) =>
    //             `font-medium ${
    //               isActive
    //                 ? "text-black border-b-2 border-black"
    //                 : "text-gray-700 hover:text-black"
    //             }`
    //           }
    //         >
    //           {item.name}
    //         </NavLink>
    //       ))}
    //     </ul>

    //     {/* Desktop Search + Icons */}
    //     <div className="hidden md:flex items-center gap-4">
    //       <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
    //         <FiSearch className="text-gray-500" />
    //         <input
    //           type="text"
    //           placeholder="Search furniture..."
    //           className="bg-transparent outline-none px-2"
    //         />
    //       </div>

    //       <FiUser className="text-xl cursor-pointer" />
    //       <FiShoppingCart className="text-xl cursor-pointer" />
    //     </div>

    //     {/* Mobile Icons */}
    //     <div className="flex md:hidden items-center gap-3 mr-3">
    //       <FiUser className="text-xl cursor-pointer" />
    //       <FiShoppingCart className="text-xl cursor-pointer" />
    //     </div>

    //     {/* Mobile Hamburger */}
    //     <button
    //       className="md:hidden text-2xl"
    //       onClick={() => setMobileOpen(!mobileOpen)}
    //     >
    //       {mobileOpen ? <FiX /> : <FiMenu />}
    //     </button>
    //   </div>

    //   {/* Mobile Menu */}
    //   <div
    //     className={`md:hidden bg-white shadow transition-all ${
    //       mobileOpen ? "h-auto py-4 px-6" : "h-0 overflow-hidden"
    //     }`}
    //   >
    //     <ul className="flex flex-col gap-4">
    //       {navItems.map((item) => (
    //         <NavLink
    //           key={item.to}
    //           to={item.to}
    //           onClick={() => setMobileOpen(false)}
    //           className={({ isActive }) =>
    //             `font-medium ${
    //               isActive
    //                 ? "text-black border-b-2 border-black"
    //                 : "text-gray-700"
    //             }`
    //           }
    //         >
    //           {item.name}
    //         </NavLink>
    //       ))}

    //       {/* Mobile Search */}
    //       <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 mt-4">
    //         <FiSearch className="text-gray-500" />
    //         <input
    //           type="text"
    //           placeholder="Search"
    //           className="bg-transparent outline-none px-2 w-full"
    //         />
    //       </div>
    //     </ul>
    //   </div>
    // </nav>
    // <nav class="bg-white shadow-lg sticky top-0 z-50">
    //     <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    //         <div class="flex justify-between items-center h-16">
    //             <div class="flex items-center">
    //                 <div class="text-2xl font-bold text-gray-800">
    //                     <i class="fas fa-couch text-orange-500 mr-2"></i><img src="/logo/logos.jpg" alt=""  className="h-18 w-25 object-contain mb-10 cursor-pointer"/>
    //                 </div>
    //             </div>
    //             <div class="hidden md:flex space-x-8">
    //                 <a href="#home" class="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors">Home</a>
    //                 <a href="#shop" class="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors">Shop</a>
    //                 <a href="#categories" class="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors">Categories</a>
    //                 <a href="#about" class="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors">About</a>
    //                 <a href="#contact" class="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors">Contact</a>
    //             </div>
    //             <div class="flex items-center space-x-6">
    //                 <a href="#cart" class="text-gray-600 hover:text-orange-500 text-xl transition-colors">
    //                     <i class="fas fa-shopping-cart"></i>
    //                 </a>
    //                 <a href="#login" class="text-gray-600 hover:text-orange-500 text-xl transition-colors">
    //                     <i class="fas fa-user"></i>
    //                 </a>
    //             </div>
    //         </div>
    //     </div>
    // </nav>
   
//   )
// };

// export default Navbar;





import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-gray-800 flex items-center">
              <i className="fas fa-couch text-orange-500 mr-2"></i>
              <img
                src="/logo/logos.jpg"
                alt="Logo"
                className="h-18 w-25 object-contain mb-10 cursor-pointer"
              />
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors"
            >
              Shop
            </Link>
            <Link
              to="/categories"
              className="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors"
            >
              Categories
            </Link>
            <Link
              to="/about"
              className="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="nav-link relative text-gray-600 hover:text-orange-500 font-medium transition-colors"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link
              to="/cart"
              className="text-gray-600 hover:text-orange-500 text-xl transition-colors"
            >
              <i className="fas fa-shopping-cart"></i>
            </Link>

            {/* Login link */}
            <Link
              to="/login"
              className="text-gray-600 hover:text-orange-500 text-xl transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
