import React from "react";
import { useParams, Link } from "react-router-dom";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import {
  FaArrowLeft,
  FaBookOpen,
  FaChevronRight,
} from "react-icons/fa";

export const CategoryPage = () => {
  const { categoryName } = useParams();

  const filteredBooks = books.filter(
    (book) => book.category === categoryName
  );

  return (
    <section className="min-h-screen bg-[#FAFCFB]">

      {/* ================= HERO ================= */}
      <div className="bg-slate-50 px-5 py-14 sm:py-16">
        <div className="container mx-auto">

          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
            <Link
              to="/"
              className="transition hover:text-[#0C463C]"
            >
              Home
            </Link>

            <FaChevronRight className="text-[9px]" />

            <span className="font-medium text-[#0C463C]">
              {categoryName}
            </span>
          </div>


          {/* Small Label */}
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1 w-8 rounded-full bg-amber-400"></span>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0C463C]">
              Book Category
            </p>
          </div>


          {/* Title */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <h1 className="text-4xl font-bold capitalize leading-tight text-slate-900 sm:text-5xl">
                {categoryName}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Explore our collection of{" "}
                <span className="font-semibold text-[#0C463C]">
                  {categoryName}
                </span>{" "}
                books and discover your next favorite story.
              </p>
            </div>


            {/* Books Count */}
            <div className="flex w-fit items-center gap-3 rounded-2xl border border-white bg-white/70 px-4 py-3 shadow-sm backdrop-blur">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEFCFA] text-[#0C463C]">
                <FaBookOpen />
              </div>

              <div>
                <p className="text-lg font-bold text-slate-800">
                  {filteredBooks.length}
                </p>

                <p className="text-xs text-slate-500">
                  {filteredBooks.length === 1
                    ? "Book"
                    : "Books"}
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>


      {/* ================= BOOKS SECTION ================= */}
      <div className="container mx-auto px-5 py-10 sm:py-14">

        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between">

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Our Collection
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              {categoryName} Books
            </h2>
          </div>


          {/* Back To Shop */}
          <Link
            to="/shop"
            className="
              hidden sm:flex
              items-center gap-2
              rounded-full
              border border-slate-200
              bg-white
              px-5 py-2.5
              text-sm font-semibold
              text-[#0C463C]
              shadow-sm
              transition-all
              hover:bg-[#0C463C]
              hover:text-white
            "
          >
            <FaArrowLeft className="text-xs" />
            View All Books
          </Link>

        </div>


        {/* ================= BOOKS ================= */}

        {filteredBooks.length > 0 ? (

          <div
            className="
              grid
              grid-cols-2
              gap-4
              sm:grid-cols-2
              sm:gap-6
              lg:grid-cols-4
              lg:gap-8
            "
          >
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))}
          </div>

        ) : (

          /* ================= EMPTY STATE ================= */

          <div
            className="
              flex min-h-[350px]
              flex-col
              items-center
              justify-center
              rounded-3xl
              bg-white
              px-5
              text-center
              shadow-sm
            "
          >

            <div
              className="
                mb-5
                flex h-20 w-20
                items-center justify-center
                rounded-full
                bg-[#EEFCFA]
                text-2xl
                text-[#0C463C]
              "
            >
              <FaBookOpen />
            </div>

            <h2 className="text-xl font-bold text-slate-800">
              No books found
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
              There are currently no books available in this
              category.
            </p>

            <Link
              to="/shop"
              className="
                mt-6
                rounded-full
                bg-[#0C463C]
                px-6 py-3
                text-sm font-semibold
                text-white
                shadow-md
                transition-all
                hover:-translate-y-1
                hover:shadow-lg
              "
            >
              Browse All Books
            </Link>

          </div>

        )}


        {/* ================= MOBILE BACK BUTTON ================= */}

        {filteredBooks.length > 0 && (
          <div className="mt-10 flex justify-center sm:hidden">

            <Link
              to="/shop"
              className="
                flex items-center gap-2
                rounded-full
                border border-slate-200
                bg-white
                px-6 py-3
                text-sm font-semibold
                text-[#0C463C]
                shadow-sm
                transition-all
                hover:bg-[#0C463C]
                hover:text-white
              "
            >
              <FaArrowLeft className="text-xs" />
              View All Books
            </Link>

          </div>
        )}

      </div>

    </section>
  );
};

export default CategoryPage;