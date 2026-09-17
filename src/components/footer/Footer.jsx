import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";

export const Footer = () => {
  return (
    <footer className="mt-20 bg-[#0C463C] text-white">

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16">

        {/* ================= TOP ================= */}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">

          {/* ================= BRAND ================= */}

          <div className="lg:col-span-4">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-xl font-bold text-[#0C463C]">
                B
              </div>

              <div>
                <h2 className="text-3xl font-bold tracking-wide text-white">
                  Bookoria
                </h2>

                <p className="text-[10px] uppercase tracking-[0.35em] text-emerald-200">
                  Book Haven
                </p>
              </div>

            </div>


            <p className="mt-6 max-w-sm text-sm leading-7 text-emerald-100/70">
              Some stories entertain you.
              Others quietly change who you are.
              Discover your next story with Bookoria.
            </p>


            {/* Decorative Line */}

            <div className="mt-7 flex items-center gap-3">

              <span className="h-[2px] w-12 rounded-full bg-amber-400"></span>

              <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span>

              <span className="h-[2px] w-20 rounded-full bg-white/20"></span>

            </div>

          </div>


          {/* ================= QUICK LINKS ================= */}

          <div className="lg:col-span-2">

            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-emerald-100/70">

              <li>
                <NavLink
                  to="/"
                  className="transition hover:pl-1 hover:text-amber-300"
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/shop"
                  className="transition hover:pl-1 hover:text-amber-300"
                >
                  Shop
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className="transition hover:pl-1 hover:text-amber-300"
                >
                  About Us
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className="transition hover:pl-1 hover:text-amber-300"
                >
                  Contact
                </NavLink>
              </li>

            </ul>

          </div>


          {/* ================= POLICIES ================= */}

          <div className="lg:col-span-2">

            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">
              Information
            </h3>

            <ul className="space-y-4 text-sm text-emerald-100/70">

              <li>
                <NavLink
                  to="/termsofuse"
                  className="transition hover:pl-1 hover:text-amber-300"
                >
                  Terms of Use
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/return"
                  className="transition hover:pl-1 hover:text-amber-300"
                >
                  Return & Exchange
                </NavLink>
              </li>

            </ul>

          </div>


          {/* ================= NEWSLETTER ================= */}

          <div className="lg:col-span-4">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                Stay Updated
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                Join our book club
              </h3>

              <p className="mt-2 text-sm leading-6 text-emerald-100/60">
                Get updates about new books, special offers,
                and stories worth discovering.
              </p>


              {/* Input */}

              <div className="relative mt-5">

                <input
                  type="email"
                  placeholder="Your email address"
                  className="
                    w-full
                    rounded-full
                    border border-white/10
                    bg-slate-100
                    py-3.5
                    pl-5
                    pr-14
                    text-sm
                    text-slate-800
                    outline-none
                    placeholder:text-slate-400
                    focus:border-amber-400
                    focus:ring-2
                    focus:ring-amber-400/20
                  "
                />

                <button
                  className="
                    absolute
                    right-1.5
                    top-1/2
                    flex
                    h-10
                    w-10
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-full
                    bg-amber-400
                    text-[#0C463C]
                    transition-all
                    hover:scale-105
                    hover:bg-amber-300
                  "
                >
                  <IoArrowForward />
                </button>

              </div>

            </div>

          </div>

        </div>


        {/* ================= DIVIDER ================= */}

        <div className="my-10 h-px bg-white/10"></div>


        {/* ================= BOTTOM ================= */}

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Social */}

          <div className="flex items-center gap-3">

            <span className="mr-2 text-xs uppercase tracking-widest text-emerald-100/50">
              Follow us
            </span>


            <a
              href="#"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/10
                bg-white/5
                text-sm
                transition-all
                hover:-translate-y-1
                hover:bg-blue-600
              "
            >
              <FaFacebookF />
            </a>


            <a
              href="#"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/10
                bg-white/5
                text-sm
                transition-all
                hover:-translate-y-1
                hover:bg-pink-600
              "
            >
              <FaInstagram />
            </a>


            <a
              href="#"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/10
                bg-white/5
                text-sm
                transition-all
                hover:-translate-y-1
                hover:bg-black
              "
            >
              <FaTiktok />
            </a>

          </div>


          {/* Copyright */}

          <p className="text-center text-xs text-emerald-100/40 sm:text-right">
            © 2026 Bookoria Book Haven.
            <span className="hidden sm:inline"> </span>
            All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;