import React from "react";
import { books } from "../../data/books";
import BookCard from "../BookCard";
import { Link } from "react-router-dom";

export const BestSeller = () => {
  const bestSellerBooks = books.filter(
    (book) => book.badge?.includes("Best Seller")
  );

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
              Best Seller
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Best Selling Books
            </h2>
            <p className="mt-2 text-slate-600">
              Explore the most popular books loved by our readers.
            </p>
          </div>

          <Link
            to="/shop"
            className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-800 hover:text-slate-200 hover:bg-[#0C463C]"
          >
            View All
          </Link>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellerBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;