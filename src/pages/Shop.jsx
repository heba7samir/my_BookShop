import { useMemo, useState } from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import {
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
  FaSlidersH,
  FaSortAmountDown,
} from "react-icons/fa";

export const Shop = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // عدد الكتب في كل صفحة
  const booksPerPage = 8;

  // Categories
  const categories = [
    "All",
    ...new Set(books.map((book) => book.category)),
  ];

  // Filter + Search + Sort
  const filteredBooks = useMemo(() => {
    let result = books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || book.category === category;

      return matchesSearch && matchesCategory;
    });

    // Sorting
    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "name") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }, [search, category, sort]);

  // Pagination
  const totalPages = Math.ceil(
    filteredBooks.length / booksPerPage
  );

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook =
    indexOfLastBook - booksPerPage;

  const currentBooks = filteredBooks.slice(
    indexOfFirstBook,
    indexOfLastBook
  );

  // تغيير الصفحة
  const changePage = (page) => {
    setCurrentPage(page);

  
  };

  // Search
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // Category
  const handleCategory = (e) => {
    setCategory(e.target.value);
    setCurrentPage(1);
  };

  // Sort
  const handleSort = (e) => {
    setSort(e.target.value);
    setCurrentPage(1);
  };

  return (
    <section className="min-h-screen bg-[#FAFCFB]">

      {/* ================= HERO ================= */}
      <div className="bg-[#EEFCFA] px-5 py-14 sm:py-16">
        <div className="container mx-auto">

          <div className="max-w-2xl">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-amber-400"></span>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0C463C]">
                Our Collection
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
              Find Your Next
              <span className="text-[#0C463C]">
                {" "}Favorite Book
              </span>
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Explore our collection of books and discover
              your next unforgettable story.
            </p>

          </div>

        </div>
      </div>


      {/* ================= SHOP CONTENT ================= */}
      <div className="container mx-auto px-5 py-10">

        {/* ================= SEARCH ================= */}
        <div className="mb-8 flex flex-col gap-5">

          <div className="relative w-full lg:w-[25%]">

            <FaSearch
              className="
                absolute left-4 top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search by book title or author..."
              className="
                w-full rounded-2xl
                border border-slate-200
                bg-white py-4 pl-11 pr-5
                text-sm outline-none
                transition
                focus:border-[#0C463C]
                focus:ring-2
                focus:ring-[#0C463C]/10
              "
            />

          </div>


          {/* ================= FILTERS ================= */}
          <div
            className="
              flex flex-col gap-3
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            {/* Number of books */}
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-[#0C463C]">
                {filteredBooks.length}
              </span>{" "}
              books
            </p>


            <div className="flex gap-3">

              {/* Category */}
              <div className="relative flex-1 sm:flex-none">

                <FaSlidersH
                  className="
                    pointer-events-none
                    absolute left-3 top-1/2
                    -translate-y-1/2
                    text-xs text-[#0C463C]
                  "
                />

                <select
                  value={category}
                  onChange={handleCategory}
                  className="
                    w-full appearance-none
                    rounded-xl
                    border border-slate-200
                    bg-white
                    py-3 pl-9 pr-8
                    text-xs font-medium
                    text-slate-700
                    outline-none
                    focus:border-[#0C463C]
                    sm:text-sm
                  "
                >
                  {categories.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  ))}
                </select>

              </div>


              {/* Sort */}
              <div className="relative flex-1 sm:flex-none">

                <FaSortAmountDown
                  className="
                    pointer-events-none
                    absolute left-3 top-1/2
                    -translate-y-1/2
                    text-xs text-[#0C463C]
                  "
                />

                <select
                  value={sort}
                  onChange={handleSort}
                  className="
                    w-full appearance-none
                    rounded-xl
                    border border-slate-200
                    bg-white
                    py-3 pl-9 pr-8
                    text-xs font-medium
                    text-slate-700
                    outline-none
                    focus:border-[#0C463C]
                    sm:text-sm
                  "
                >
                  <option value="default">
                    Sort
                  </option>

                  <option value="price-low">
                    Price: Low to High
                  </option>

                  <option value="price-high">
                    Price: High to Low
                  </option>

                  <option value="rating">
                    Highest Rated
                  </option>

                  <option value="name">
                    Name
                  </option>
                </select>

              </div>

            </div>

          </div>

        </div>


        {/* ================= BOOKS ================= */}

        {currentBooks.length > 0 ? (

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

            {currentBooks.map((book) => (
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
              flex min-h-[300px]
              flex-col
              items-center
              justify-center
              text-center
            "
          >

            <div
              className="
                mb-4
                flex h-16 w-16
                items-center justify-center
                rounded-full
                bg-[#EEFCFA]
              "
            >
              <FaSearch
                className="text-xl text-[#0C463C]"
              />
            </div>

            <h2 className="text-xl font-bold text-slate-800">
              No books found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Try another title, author, or category.
            </p>

          </div>

        )}


      {/* ================= PAGINATION ================= */}

{totalPages > 1 && (
  <div className="mt-12 flex items-center justify-center gap-2">

    {/* Previous Arrow */}
    <button
      onClick={() =>
        changePage(Math.max(currentPage - 1, 1))
      }
      disabled={currentPage === 1}
      className="
        flex h-10 w-10
        items-center justify-center
        rounded-full
        border border-slate-200
        bg-white
        text-[#0C463C]
        shadow-sm
        transition-all
        hover:bg-[#0C463C]
        hover:text-white
        disabled:cursor-not-allowed
        disabled:opacity-30
      "
    >
      <FaChevronLeft className="text-xs" />
    </button>


    {/* Page Numbers */}

    {/* الصفحة الأولى */}
    <button
      onClick={() => changePage(1)}
      className={`
        flex h-10 min-w-10
        items-center justify-center
        rounded-full
        px-3 text-sm font-semibold
        transition-all
        ${
          currentPage === 1
            ? "bg-[#0C463C] text-white shadow-md"
            : "border border-slate-200 bg-white text-slate-600 hover:border-[#0C463C] hover:text-[#0C463C]"
        }
      `}
    >
      1
    </button>


    {/* النقاط قبل الصفحة الحالية */}
    {currentPage > 3 && (
      <span className="px-1 text-slate-400">
        ...
      </span>
    )}


    {/* الصفحات القريبة من الصفحة الحالية */}
    {Array.from(
      { length: totalPages },
      (_, index) => index + 1
    )
      .filter((page) => {
        return (
          page !== 1 &&
          page !== totalPages &&
          Math.abs(page - currentPage) <= 1
        );
      })
      .map((page) => (
        <button
          key={page}
          onClick={() => changePage(page)}
          className={`
            flex h-10 min-w-10
            items-center justify-center
            rounded-full
            px-3 text-sm font-semibold
            transition-all
            ${
              currentPage === page
                ? "bg-[#0C463C] text-white shadow-md"
                : "border border-slate-200 bg-white text-slate-600 hover:border-[#0C463C] hover:text-[#0C463C]"
            }
          `}
        >
          {page}
        </button>
      ))}


    {/* النقاط بعد الصفحة الحالية */}
    {currentPage < totalPages - 2 && (
      <span className="px-1 text-slate-400">
        ...
      </span>
    )}


    {/* الصفحة الأخيرة */}

    {totalPages > 1 && (
      <button
        onClick={() => changePage(totalPages)}
        className={`
          flex h-10 min-w-10
          items-center justify-center
          rounded-full
          px-3 text-sm font-semibold
          transition-all
          ${
            currentPage === totalPages
              ? "bg-[#0C463C] text-white shadow-md"
              : "border border-slate-200 bg-white text-slate-600 hover:border-[#0C463C] hover:text-[#0C463C]"
          }
        `}
      >
        {totalPages}
      </button>
    )}


    {/* Next Arrow */}
    <button
      onClick={() =>
        changePage(
          Math.min(currentPage + 1, totalPages)
        )
      }
      disabled={currentPage === totalPages}
      className="
        flex h-10 w-10
        items-center justify-center
        rounded-full
        border border-slate-200
        bg-white
        text-[#0C463C]
        shadow-sm
        transition-all
        hover:bg-[#0C463C]
        hover:text-white
        disabled:cursor-not-allowed
        disabled:opacity-30
      "
    >
      <FaChevronRight className="text-xs" />
    </button>

  </div>
)}

      </div>

    </section>
  );
};

export default Shop;