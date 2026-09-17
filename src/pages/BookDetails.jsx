import { Link, useParams } from "react-router-dom";
import { books } from "../data/books";
import BookGallery from "../components/BookDetails/BookGallery";
import BookInfo from "../components/BookDetails/BookInfo";
import SimilarBooks from "../components/BookDetails/SimilarBooks";
import {
  FaChevronRight,
  FaBookOpen,
  FaArrowLeft,
} from "react-icons/fa";

const BookDetails = () => {
  const { id } = useParams();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  if (!book) {
    return (
      <section className="min-h-screen bg-[#FAFCFB] px-5 py-32">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EEFCFA] text-3xl text-[#0C463C]">
            <FaBookOpen />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-slate-900">
            Book Not Found
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Sorry, we couldn't find the book you're looking for.
          </p>

          <Link
            to="/shop"
            className="
              mt-7
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#0C463C]
              px-6 py-3
              text-sm
              font-semibold
              text-white
              shadow-md
              transition-all
              hover:-translate-y-1
              hover:shadow-lg
            "
          >
            <FaArrowLeft className="text-xs" />
            Back to Shop
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FAFCFB]">

      {/* ================= HERO / BREADCRUMB ================= */}

      <div className="bg-[#EEFCFA] px-5 pb-8 pt-10 sm:pb-10 sm:pt-12">

        <div className="container mx-auto">

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">

            <Link
              to="/"
              className="transition hover:text-[#0C463C]"
            >
              Home
            </Link>

            <FaChevronRight className="text-[9px]" />

            <Link
              to="/shop"
              className="transition hover:text-[#0C463C]"
            >
              Shop
            </Link>

            <FaChevronRight className="text-[9px]" />

            <span className="font-medium text-[#0C463C]">
              {book.title}
            </span>

          </div>

        </div>

      </div>


      {/* ================= BOOK DETAILS ================= */}

      <div className="container mx-auto px-5 py-10 sm:py-14 lg:py-16">

        <div
          className="
            relative
            overflow-hidden
            rounded-[30px]
            border border-slate-100
            bg-white
            p-5
            shadow-sm
            sm:rounded-[36px]
            sm:p-8
            lg:p-10
          "
        >

          {/* Decorative background */}

          <div
            className="
              pointer-events-none
              absolute
              -right-24
              -top-24
              h-64
              w-64
              rounded-full
              bg-[#EEFCFA]
              opacity-70
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-32
              -left-20
              h-72
              w-72
              rounded-full
              bg-amber-50
              opacity-70
            "
          />


          {/* Content */}

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

            {/* Gallery */}

            <div className="min-w-0">
              <BookGallery book={book} />
            </div>


            {/* Info */}

            <div className="min-w-0">
              <BookInfo book={book} />
            </div>

          </div>

        </div>


        {/* ================= SIMILAR BOOKS ================= */}

        <div className="mt-16 sm:mt-20">

          <div className="mb-8 flex items-end justify-between">

            <div>

              <div className="mb-2 flex items-center gap-2">

                <span className="h-1 w-8 rounded-full bg-amber-400"></span>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0C463C]">
                  You May Also Like
                </p>

              </div>

              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Similar Books
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                More stories you might enjoy based on your current selection.
              </p>

            </div>

            <Link
              to="/shop"
              className="
                hidden
                items-center
                gap-2
                rounded-full
                border border-slate-200
                bg-white
                px-5 py-2.5
                text-sm
                font-semibold
                text-[#0C463C]
                shadow-sm
                transition-all
                hover:bg-[#0C463C]
                hover:text-white
                sm:flex
              "
            >
              Browse All
              <FaArrowLeft className="text-xs" />
            </Link>

          </div>


          <div className="rounded-[30px] bg-[#EEFCFA]/60 p-4 sm:rounded-[35px] sm:p-7">

            <SimilarBooks currentBook={book} />

          </div>


          {/* Mobile button */}

          <div className="mt-8 flex justify-center sm:hidden">

            <Link
              to="/shop"
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border border-slate-200
                bg-white
                px-6 py-3
                text-sm
                font-semibold
                text-[#0C463C]
                shadow-sm
                transition-all
                hover:bg-[#0C463C]
                hover:text-white
              "
            >
              <FaArrowLeft className="text-xs" />
              Browse All Books
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
};

export default BookDetails;