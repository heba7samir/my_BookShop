import React from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";

export const Shop = () => {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="container mx-auto px-4">
        {/* عنوان الصفحة */}
        <div className="mb-10 text-center">
          <h1 className="font-heading text-4xl text-slate-900">
            Book Shop
          </h1>
          <p className="mt-3 text-slate-600">
            Explore all available books and discover your next favorite read.
          </p>
        </div>

        {/* عرض كل الكتب */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shop;
