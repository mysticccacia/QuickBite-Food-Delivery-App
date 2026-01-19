import React, { useState, useEffect, useRef } from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMenu, IoClose } from "react-icons/io5";
import { useAuth } from "../context/AuthContext";
import { MdAddToPhotos } from "react-icons/md";
import { MdOutlinePendingActions } from "react-icons/md";
import { useCity } from "../context/CityContext";
import { useNavigate } from "react-router-dom";
import useShop from "../hooks/useShop";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const { user, handleLogout } = useAuth();
  const { city } = useCity();
  const { shop, loading } = useShop();
  const firstLetter = user?.fullName?.charAt(0)?.toUpperCase() || "U";

  // 🔹 Close profile popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoutUser = () => {
    handleLogout();
    setProfileOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        {/* 🍔 Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl md:text-3xl font-bold text-[#fda860] select-none">
            QuickBite😋
          </span>
        </div>

        {/* 💻 Desktop Section */}
        <div className="hidden md:flex items-center gap-6">
          {/* 📍 Location */}
          <div className="flex items-center gap-2 text-gray-700">
            <FaLocationDot className="text-[#fda860]" size={20} />
            <span className="font-medium">{city}, IN</span>
          </div>

          {/* 🔍 Search Bar */}
          {user.role === "user" && (
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full w-72 hover:shadow-sm transition">
              <FaSearch className="text-gray-500" />
              <input
                type="text"
                placeholder="Search for dishes, restaurants..."
                className="ml-2 bg-transparent outline-none w-full text-sm"
              />
            </div>
          )}

          {/* ➕ Add Item (Owner Only) */}
          {user.role === "owner" && (
            <>
              <button  onClick={() => navigate(`/add-food-items/${shop._id}`)} className="flex items-center gap-2 hover:text-[#fda860] transition text-gray-700">
                <MdAddToPhotos />
                <span>Add Item</span>
              </button>

              {/* pending orders */}
              <button className="relative flex items-center gap-2 hover:text-[#fda860] transition text-gray-700">
                <div className="relative">
                  <MdOutlinePendingActions size={18} />

                  {/* Badge */}
                  <span
                    className="absolute -top-2 -right-2 flex items-center justify-center
                     w-4 h-4 text-[10px] font-semibold text-white
                     bg-amber-500 rounded-full"
                  >
                    0
                  </span>
                </div>

                <span>Orders</span>
              </button>
            </>
          )}

          {/* 🛒 My Orders */}
          {user.role === "user" && (
            <button className="flex items-center gap-2 hover:text-[#fda860] transition text-gray-700">
              <FaShoppingCart size={18} />
              <span>My Orders</span>
            </button>
          )}

          {/* 👤 Profile Circle */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fda860] text-white font-semibold hover:scale-105 transition"
            >
              {firstLetter}
            </button>

            {/* Profile Popup */}
            {profileOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-3 animate-fade-in">
                <p className="text-center font-medium text-gray-800">
                  {user?.fullName || "Guest User"}
                </p>
                <hr className="my-2" />
                <button
                  onClick={handleLogoutUser}
                  className="block w-full text-center text-red-500 font-medium hover:bg-gray-50 py-2 rounded-md"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 📱 Mobile Section */}
        <div className="flex items-center gap-4 md:hidden">
          {/* Search Icon */}
          {user.role === "user" && (
            <button
              onClick={() => setSearchOpen(true)}
              className="text-gray-700 text-xl hover:text-[#fda860] transition"
            >
              <FaSearch />
            </button>
          )}

          {/* Menu Button */}
          <button
            className="text-2xl text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IoClose /> : <IoMenu />}
          </button>
        </div>
      </div>

      {/* 📱 Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-3 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <FaLocationDot className="text-[#fda860]" size={20} />
              <span className="font-medium">{city}, IN</span>
            </div>

            {/* ➕ Add Item (Owner Only) */}
            {user.role === "owner" && (
              <>
                <button   onClick={() => navigate(`/add-food-items/${shop._id}`)} className="flex items-center gap-2 text-gray-700 hover:text-[#fda860] transition">
                  <MdAddToPhotos size={18} />
                  <span>Add Item</span>
                </button>
                <button className="flex items-center gap-2 text-gray-700 hover:text-[#fda860] transition">
                  <div className="relative">
                    <MdOutlinePendingActions size={18} />

                    {/* Badge */}
                    <span
                      className="absolute -top-2 -right-2 flex items-center justify-center
                     w-4 h-4 text-[10px] font-semibold text-white
                     bg-amber-500 rounded-full"
                    >
                      0
                    </span>
                  </div>
                  <span>Orders</span>
                </button>
              </>
            )}

            {/* 🛒 My Orders */}
            {user.role === "user" && (
              <button className="flex items-center gap-2 hover:text-[#fda860] transition text-gray-700">
                <FaShoppingCart size={18} />
                <span>My Orders</span>
              </button>
            )}

            {/* Profile (mobile) */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fda860] text-white font-semibold">
                  {firstLetter}
                </div>
                <span className="font-medium text-gray-700">
                  {user?.fullName}
                </span>
              </div>
              <button
                onClick={handleLogoutUser}
                className="text-sm text-red-500 font-medium hover:underline"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🔍 Mobile Search Popup */}
      {searchOpen && (
        <div className="absolute top-0 left-0 w-full h-full bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center z-50 animate-fade-in">
          <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-11/12 max-w-md shadow-md">
            <FaSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search for dishes, restaurants..."
              className="ml-2 bg-transparent outline-none w-full text-sm"
            />
          </div>
          <button
            onClick={() => setSearchOpen(false)}
            className="mt-2 text-gray-700 text-2xl hover:text-red-500 transition"
          >
            <IoClose />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
