import React, { useState } from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export const Shop = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const booksPerPage = 10;

  // حساب بداية ونهاية الكتب المعروضة
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;

  // الكتب الخاصة بالصفحة الحالية
  const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook);

  // عدد الصفحات
  const totalPages = Math.ceil(books.length / booksPerPage);

  return (
    <section className="container mx-auto px-5 py-20">
      <h1 className="text-4xl font-bold mb-10">Shop</h1>

      {/* الكتب */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {currentBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-12">
        {/* Previous */}
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="p-3 rounded-xl border border-slate-300 disabled:opacity-50 hover:bg-slate-100 transition"
        >
          <FaChevronLeft />
        </button>

        {/* أرقام الصفحات */}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-xl transition ${currentPage === page
                  ? "bg-[#0C463C] text-white"
                  : "border border-slate-300 hover:bg-slate-100"
                }`}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="p-3 rounded-xl border border-slate-300 disabled:opacity-50 hover:bg-slate-100 transition"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Shop;