import React, { useState } from "react";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import { MdMenuBook } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";
import { IoHeart } from "react-icons/io5";
import { LuUserCheck } from "react-icons/lu";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { FaUserEdit } from "react-icons/fa";
import { books } from "../../data/books";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";
import { RiUserAddLine } from "react-icons/ri";
import { RiBook3Line } from "react-icons/ri";
export const Header = ({ isOpen, setIsOpen }) => {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  // استخراج التصنيفات بدون تكرار
  const categories = [...new Set(books.map((book) => book.category))];

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-200 ${isActive
      ? "bg-[#0C463C] text-white font-semibold"
      : "text-slate-700 hover:bg-slate-200 hover:text-slate-900"
    }`;

  return (
    <div className="header bg-[#0C463C]/60 fixed w-full h-[65px] z-[100]">
      <div className="container flex justify-between items-center p-4 md:px-8 w-full h-full max-w-none">
        {/* زر فتح/غلق القائمة */}
        <div className="nav relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl text-white"
          >
            {isOpen ? <IoCloseOutline /> : <MdMenuBook />}
          </button>

          {/* Overlay */}
          {isOpen && (
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
          )}

          {/* القائمة الجانبية */}
          <div
            className={`fixed top-0 left-0 h-screen w-[300px] bg-white shadow-2xl z-[999]
            transition-transform duration-300 ease-out rounded-r-[60px]
            flex flex-col
            ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Header داخل القائمة */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 flex-shrink-0">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Bookoria</h2>
                <p className="text-sm text-slate-500">Book Haven</p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <IoCloseOutline className="text-2xl" />
              </button>
            </div>

            {/* الروابط - الجزء القابل للتمرير */}
            <div className="menu flex flex-col gap-2 p-4 flex-1 overflow-y-auto">
              <NavLink
                to="/"
                end
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>

              <NavLink
                to="/shop"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                Shop Now
              </NavLink>

              {/* Categories */}
              <div className="flex flex-col">
                <button
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex items-center justify-between w-full py-3 px-4 rounded-xl text-slate-700 hover:bg-slate-100 transition-all duration-200"
                >
                  <span className="font-medium">Categories</span>

                  <IoIosArrowRoundForward
                    className={`text-2xl transition-transform duration-300 ${categoryOpen ? "rotate-90" : ""
                      }`}
                  />
                </button>

                {categoryOpen && (
                  <div className="ml-4 mt-2 flex flex-col gap-1 border-l border-slate-200 pl-4">
                    {categories.map((category) => (
                      <NavLink
                        key={category}
                        to={`/category/${category}`}
                        className={({ isActive }) =>
                          `py-2 px-3 rounded-lg transition-all duration-200 ${isActive
                            ? "bg-[#0C463C]/10 text-[#0C463C] font-semibold"
                            : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                          }`
                        }
                        onClick={() => setIsOpen(false)}
                      >
                        {category}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/about"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                About Us
              </NavLink>

              <NavLink
                to="/contact"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </NavLink>
              <NavLink
                to="/userprofile"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                User Profile
              </NavLink>
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="logo flex flex-col items-center">
          <NavLink to={"/"} className="text-2xl text-white font-barlow">Bookoria</NavLink>
          <p className="text-xs text-gray-200 font-barlow tracking-tight">
            Book Haven
          </p>
        </div>

        {/* Icons */}
        {/* Icons */}
        <div className="icons">
          {user ? (
            // المستخدم مسجل دخول
            <div className="flex gap-4 text-3xl items-center">
              <NavLink to="/whishlist" className="relative">
                <IoHeart className="text-red-500 transition-all duration-300 hover:scale-125 cursor-pointer" />

                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {wishlistItems.length}
                  </span>
                )}
              </NavLink>

              <NavLink to="/cart" className="relative">
                <RiShoppingBag3Fill className="transition-all duration-300 hover:scale-125 cursor-pointer text-slate-200" />

                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {cartItems.length}
                  </span>
                )}
              </NavLink>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="text-slate-200 transition-all duration-300 hover:scale-125"
                >
                  <FaUserEdit className="text-3xl" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-[-26px] mt-[13px] w-40 px-4 rounded-2xl bg-white shadow-xl border border-slate-200 py-2 z-[999] transition-all duration-300">
                    <NavLink
                      to="/userprofile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex flex-row gap-4 items-center px-2 py-3 text-sm text-slate-800 hover:bg-slate-100"
                    >
                      My Profile
                      <LuUserCheck className="text-xl"/>
                    </NavLink>

                    <button
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                        navigate("/login");
                      }}
                      className="w-full text-left px-2 py-3 text-sm text-red-600 hover:bg-red-50 flex flex-row gap-4 items-center "
                    >
                      Logout
                      <FaArrowRightFromBracket className="text-xl" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            // المستخدم غير مسجل دخول
            <div className="relative">
              {/* Desktop */}
              <div className="hidden md:flex gap-3">
                <NavLink
                  to="/login"
                  className="rounded-lg border border-white/40 px-4 py-2 text-sm text-white hover:bg-white hover:text-[#0C463C] transition"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0C463C] hover:bg-slate-100 transition"
                >
                  Register
                </NavLink>
              </div>

              {/* Mobile */}
              <div className="md:hidden">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="text-white transition-all duration-300 hover:scale-125"
                >
                  <FaUserEdit className="text-3xl" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-[14px] w-48 rounded-2xl bg-white shadow-xl border border-slate-200 py-2 z-[999]">
                    <NavLink
                      to="/login"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-3 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Login
                    </NavLink>

                    <NavLink
                      to="/register"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-3 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Register
                    </NavLink>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};