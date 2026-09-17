import  { useState } from "react";
import { books } from "../../data/books";
import BookCard from "../BookCard";
import { Link } from "react-router-dom";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

export const BestSeller = () => {
  const bestSellerBooks = books.filter((book) =>
    book.badge?.includes("Best Seller")
  );

  const [startIndex, setStartIndex] = useState(0);

  // عدد الكتب على الشاشات الكبيرة
  const desktopVisible = 4;

  const canGoBack = startIndex > 0;
  const canGoForward =
    startIndex + desktopVisible < bestSellerBooks.length;

  const handleNext = () => {
    if (canGoForward) {
      setStartIndex((prev) => prev + desktopVisible);
    }
  };

  const handlePrev = () => {
    if (canGoBack) {
      setStartIndex((prev) => Math.max(0, prev - desktopVisible));
    }
  };

  const visibleBooks = bestSellerBooks.slice(
    startIndex,
    startIndex + desktopVisible
  );

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">

        {/* ================= HEADER ================= */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-amber-400"></span>

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0C463C]">
                Best Seller
              </p>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Books Everyone Is Reading
            </h2>

            <p className="mt-3 max-w-xl text-slate-500">
              Discover the books our readers can't stop talking about.
            </p>
          </div>

          {/* View All */}
          <Link
            to="/shop"
            className="group flex w-fit items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-[#0C463C] transition-all duration-300 hover:border-[#0C463C] hover:bg-[#0C463C] hover:text-white"
          >
            View All

            <IoChevronForward className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>


        {/* ================= BOOKS AREA ================= */}
        <div className="relative">

          {/* Desktop Previous Arrow */}
          <button
            onClick={handlePrev}
            disabled={!canGoBack}
            className={`absolute -left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-lg transition-all duration-300 lg:flex
              ${
                canGoBack
                  ? "border-slate-200 text-[#0C463C] hover:-translate-x-1 hover:bg-[#0C463C] hover:text-white"
                  : "cursor-not-allowed border-slate-100 text-slate-300"
              }`}
            aria-label="Previous books"
          >
            <IoChevronBack className="text-xl" />
          </button>


          {/* Desktop Books */}
          <div className="hidden overflow-hidden lg:block">
            <div
              key={startIndex}
              className="grid grid-cols-4 gap-8 animate-[fadeIn_0.5s_ease]"
            >
              {visibleBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>


          {/* Desktop Next Arrow */}
          <button
            onClick={handleNext}
            disabled={!canGoForward}
            className={`absolute -right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-lg transition-all duration-300 lg:flex
              ${
                canGoForward
                  ? "border-slate-200 text-[#0C463C] hover:translate-x-1 hover:bg-[#0C463C] hover:text-white"
                  : "cursor-not-allowed border-slate-100 text-slate-300"
              }`}
            aria-label="Next books"
          >
            <IoChevronForward className="text-xl" />
          </button>


          {/* ================= MOBILE ================= */}
          <div className="flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scrollbar-hide lg:hidden">
            {bestSellerBooks.map((book) => (
              <div
                key={book.id}
                className="w-[78%] flex-shrink-0 snap-center sm:w-[48%]"
              >
                <BookCard book={book} />
              </div>
            ))}
          </div>

        </div>


        {/* ================= MOBILE HINT ================= */}
        <div className="mt-5 flex items-center justify-center gap-3 lg:hidden">
          <span className="h-[1px] w-8 bg-slate-200"></span>

          <p className="text-xs font-medium text-slate-400">
            Swipe to explore more books
          </p>

          <IoChevronForward className="animate-pulse text-[#0C463C]" />

          <span className="h-[1px] w-8 bg-slate-200"></span>
        </div>


        {/* ================= DESKTOP INDICATOR ================= */}
        {bestSellerBooks.length > desktopVisible && (
          <div className="mt-8 hidden items-center justify-center gap-2 lg:flex">
            {Array.from({
              length: Math.ceil(bestSellerBooks.length / desktopVisible),
            }).map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  Math.floor(startIndex / desktopVisible) === index
                    ? "w-8 bg-[#0C463C]"
                    : "w-2 bg-slate-200"
                }`}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default BestSeller;