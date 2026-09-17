import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { MdMenuBook } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";
import { IoHeart } from "react-icons/io5";
import { LuUserCheck } from "react-icons/lu";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { FaUserEdit } from "react-icons/fa";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";

import { books } from "../../data/books";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

export const Header = ({ isOpen, setIsOpen }) => {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const categories = [
    ...new Set(books.map((book) => book.category)),
  ];

  /* ================= MENU LINK ================= */

  const linkClass = ({ isActive }) =>
    `
      group flex items-center justify-between
      rounded-2xl px-4 py-3
      text-sm font-medium
      transition-all duration-300
      ${
        isActive
          ? "bg-[#0C463C] text-white shadow-md"
          : "text-slate-700 hover:bg-[#EEFCFA] hover:text-[#0C463C]"
      }
    `;

  return (
    <>
      {/* ================= HEADER ================= */}

      <header
        className="
          fixed top-0 left-0 z-[100]
          h-[68px] w-full
          border-b border-white/10
          bg-[#0C463C]/70
          shadow-lg shadow-black/5
          backdrop-blur-md
        "
      >
        <div
          className="
            flex h-full w-full
            items-center justify-between
            px-4 sm:px-6 lg:px-8
          "
        >

          {/* ================= MENU BUTTON ================= */}

          <div className="relative">

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-full
                border border-white/15
                bg-white/10
                text-2xl text-white
                transition-all duration-300
                hover:bg-white
                hover:text-[#0C463C]
                hover:scale-105
              "
            >
              {isOpen ? (
                <IoCloseOutline />
              ) : (
                <MdMenuBook />
              )}
            </button>


            {/* ================= OVERLAY ================= */}

            {isOpen && (
              <div
                className="
                  fixed inset-0
                  z-40
                  bg-black/40
                  backdrop-blur-sm
                "
                onClick={() => setIsOpen(false)}
              />
            )}


            {/* ================= SIDE MENU ================= */}

            <div
              className={`
                fixed left-0 top-0
                z-[999]
                flex h-screen
                w-[290px]
                flex-col
                overflow-hidden
                rounded-r-[35px]
                bg-white
                shadow-2xl
                transition-transform
                duration-300
                ease-out
                sm:w-[320px]

                ${
                  isOpen
                    ? "translate-x-0"
                    : "-translate-x-full"
                }
              `}
            >

              {/* ===== MENU HEADER ===== */}

              <div
                className="
                  flex-shrink-0
                  border-b border-slate-100
                  bg-[#EEFCFA]
                  px-5 py-5
                "
              >

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        flex h-11 w-11
                        items-center justify-center
                        rounded-2xl
                        bg-[#0C463C]
                        text-xl
                        text-amber-300
                      "
                    >
                      <MdMenuBook />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#0C463C]">
                        Bookoria
                      </h2>

                      <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        Book Haven
                      </p>
                    </div>

                  </div>


                  <button
                    onClick={() => setIsOpen(false)}
                    className="
                      flex h-9 w-9
                      items-center justify-center
                      rounded-full
                      bg-white
                      text-slate-500
                      shadow-sm
                      transition
                      hover:bg-[#0C463C]
                      hover:text-white
                    "
                  >
                    <IoCloseOutline className="text-xl" />
                  </button>

                </div>

              </div>


              {/* ===== MENU LINKS ===== */}

              <div
                className="
                  flex flex-1
                  flex-col
                  gap-2
                  overflow-y-auto
                  p-4
                "
              >

                <NavLink
                  to="/"
                  end
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Home</span>
                </NavLink>


                <NavLink
                  to="/shop"
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Shop Now</span>
                </NavLink>


                {/* ===== CATEGORIES ===== */}

                <div className="flex flex-col">

                  <button
                    onClick={() =>
                      setCategoryOpen(!categoryOpen)
                    }
                    className="
                      flex w-full
                      items-center justify-between
                      rounded-2xl
                      px-4 py-3
                      text-sm font-medium
                      text-slate-700
                      transition-all
                      hover:bg-[#EEFCFA]
                      hover:text-[#0C463C]
                    "
                  >

                    <span>Categories</span>

                    <IoIosArrowRoundForward
                      className={`
                        text-2xl
                        transition-transform
                        duration-300
                        ${
                          categoryOpen
                            ? "rotate-90 text-[#0C463C]"
                            : ""
                        }
                      `}
                    />

                  </button>


                  {categoryOpen && (
                    <div
                      className="
                        ml-4 mt-1
                        flex flex-col
                        gap-1
                        border-l-2
                        border-[#0C463C]/10
                        pl-3
                      "
                    >

                      {categories.map((category) => (

                        <NavLink
                          key={category}
                          to={`/category/${category}`}
                          className={({ isActive }) =>
                            `
                              rounded-xl
                              px-3 py-2
                              text-sm
                              transition-all
                              ${
                                isActive
                                  ? "bg-[#0C463C]/10 font-semibold text-[#0C463C]"
                                  : "text-slate-600 hover:bg-slate-50 hover:text-[#0C463C]"
                              }
                            `
                          }
                          onClick={() =>
                            setIsOpen(false)
                          }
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
                  <span>About Us</span>
                </NavLink>


                <NavLink
                  to="/contact"
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Contact Us</span>
                </NavLink>


                <NavLink
                  to="/userprofile"
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  <span>User Profile</span>
                </NavLink>

              </div>


              {/* ===== MENU FOOTER ===== */}

              <div
                className="
                  flex-shrink-0
                  border-t border-slate-100
                  px-5 py-4
                "
              >

                <p className="text-center text-[11px] text-slate-400">
                  Discover your next favorite story ✦
                </p>

              </div>

            </div>

          </div>


          {/* ================= LOGO ================= */}

          <NavLink
            to="/"
            className="
              absolute left-1/2
              flex -translate-x-1/2
              flex-col items-center
            "
          >

            <div className="flex items-center gap-1.5">

              <MdMenuBook
                className="
                  text-lg
                  text-amber-300
                  sm:text-xl
                "
              />

              <span
                className="
                  text-2xl
                  font-bold
                  tracking-wide
                  text-white
                  sm:text-3xl
                "
              >
                Bookoria
              </span>

            </div>

            <span
              className="
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-emerald-100/70
                sm:text-[9px]
              "
            >
              Book Haven
            </span>

          </NavLink>


          {/* ================= RIGHT SIDE ================= */}

          <div className="ml-auto">

            {user ? (

              /* ================= LOGGED IN ================= */

              <div className="flex items-center gap-2 sm:gap-3">


                {/* Wishlist */}

                <NavLink
                  to="/whishlist"
                  className="
                    relative
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    bg-white/10
                    text-lg
                    text-red-400
                    transition-all
                    hover:scale-105
                    hover:bg-white
                  "
                >

                  <IoHeart />

                  {wishlistItems.length > 0 && (
                    <span
                      className="
                        absolute -right-1 -top-1
                        flex h-5 w-5
                        items-center justify-center
                        rounded-full
                        bg-red-500
                        text-[10px]
                        font-bold
                        text-white
                        ring-2
                        ring-[#0C463C]
                      "
                    >
                      {wishlistItems.length}
                    </span>
                  )}

                </NavLink>


                {/* Cart */}

                <NavLink
                  to="/cart"
                  className="
                    relative
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    bg-white/10
                    text-lg
                    text-white
                    transition-all
                    hover:scale-105
                    hover:bg-white
                    hover:text-[#0C463C]
                  "
                >

                  <RiShoppingBag3Fill />

                  {cartItems.length > 0 && (
                    <span
                      className="
                        absolute -right-1 -top-1
                        flex h-5 w-5
                        items-center justify-center
                        rounded-full
                        bg-red-500
                        text-[10px]
                        font-bold
                        text-white
                        ring-2
                        ring-[#0C463C]
                      "
                    >
                      {cartItems.length}
                    </span>
                  )}

                </NavLink>


                {/* User */}

                <div className="relative">

                  <button
                    onClick={() =>
                      setUserMenuOpen(!userMenuOpen)
                    }
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-full
                      bg-white/10
                      text-lg
                      text-white
                      transition-all
                      hover:scale-105
                      hover:bg-white
                      hover:text-[#0C463C]
                    "
                  >
                    <FaUserEdit />
                  </button>


                  {userMenuOpen && (

                    <div
                      className="
                        absolute right-0
                        top-12
                        z-[999]
                        w-44
                        overflow-hidden
                        rounded-2xl
                        border border-slate-100
                        bg-white
                        p-2
                        shadow-2xl
                      "
                    >

                      <NavLink
                        to="/userprofile"
                        onClick={() =>
                          setUserMenuOpen(false)
                        }
                        className="
                          flex items-center
                          justify-between
                          rounded-xl
                          px-3 py-3
                          text-sm
                          text-slate-700
                          transition
                          hover:bg-[#EEFCFA]
                          hover:text-[#0C463C]
                        "
                      >
                        My Profile
                        <LuUserCheck className="text-lg" />
                      </NavLink>


                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                          navigate("/login");
                        }}
                        className="
                          flex w-full
                          items-center
                          justify-between
                          rounded-xl
                          px-3 py-3
                          text-sm
                          text-red-500
                          transition
                          hover:bg-red-50
                        "
                      >
                        Logout
                        <FaArrowRightFromBracket className="text-lg" />
                      </button>

                    </div>

                  )}

                </div>

              </div>

            ) : (

              /* ================= NOT LOGGED IN ================= */

              <div className="relative">

                {/* Desktop */}

                <div className="hidden items-center gap-2 sm:flex">

                  <NavLink
                    to="/login"
                    className="
                      rounded-full
                      border border-white/30
                      px-4 py-2
                      text-sm
                      font-medium
                      text-white
                      transition-all
                      hover:bg-white
                      hover:text-[#0C463C]
                    "
                  >
                    Login
                  </NavLink>


                  <NavLink
                    to="/register"
                    className="
                      rounded-full
                      bg-amber-400
                      px-5 py-2
                      text-sm
                      font-semibold
                      text-[#0C463C]
                      shadow-sm
                      transition-all
                      hover:-translate-y-0.5
                      hover:bg-amber-300
                      hover:shadow-md
                    "
                  >
                    Register
                  </NavLink>

                </div>


                {/* Mobile */}

                <div className="sm:hidden">

                  <button
                    onClick={() =>
                      setUserMenuOpen(!userMenuOpen)
                    }
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-full
                      bg-white/10
                      text-lg
                      text-white
                      transition-all
                      hover:bg-white
                      hover:text-[#0C463C]
                    "
                  >
                    <FaUserEdit />
                  </button>


                  {userMenuOpen && (

                    <div
                      className="
                        absolute right-0
                        top-12
                        z-[999]
                        w-44
                        overflow-hidden
                        rounded-2xl
                        border border-slate-100
                        bg-white
                        p-2
                        shadow-2xl
                      "
                    >

                      <NavLink
                        to="/login"
                        onClick={() =>
                          setUserMenuOpen(false)
                        }
                        className="
                          block
                          rounded-xl
                          px-4 py-3
                          text-sm
                          text-slate-700
                          hover:bg-[#EEFCFA]
                          hover:text-[#0C463C]
                        "
                      >
                        Login
                      </NavLink>


                      <NavLink
                        to="/register"
                        onClick={() =>
                          setUserMenuOpen(false)
                        }
                        className="
                          block
                          rounded-xl
                          px-4 py-3
                          text-sm
                          font-semibold
                          text-[#0C463C]
                          hover:bg-[#EEFCFA]
                        "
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

      </header>
    </>
  );
};

export default Header;