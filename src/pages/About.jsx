import React from "react";
import { Link } from "react-router-dom";
import {
  FaBookOpen,
  FaHeart,
  FaStar,
  FaArrowRight,
  FaQuoteLeft,
} from "react-icons/fa";

export const About = () => {
  return (
    <section className="min-h-screen bg-[#FAFCFB]">

      {/* ================= HERO ================= */}

      <div className="bg-[#EEFCFA] px-5 py-16 sm:py-20">

        <div className="container mx-auto">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Text */}

            <div>

              <div className="mb-4 flex items-center gap-2">

                <span className="h-1 w-8 rounded-full bg-amber-400"></span>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0C463C]">
                  Our Story
                </p>

              </div>

              <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                More Than Just
                <span className="block text-[#0C463C]">
                  A Bookstore
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Welcome to{" "}
                <span className="font-bold text-[#0C463C]">
                  Bookoria
                </span>
                , a cozy place for readers who believe that
                every book has a story worth discovering.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
                From unforgettable adventures to stories that
                inspire personal growth, we're here to help you
                find the book that feels like it was written for you.
              </p>


              {/* Button */}

              <Link
                to="/shop"
                className="
                  mt-7
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[#0C463C]
                  px-6 py-3.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-md
                  transition-all
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                Explore Our Books
                <FaArrowRight className="text-xs" />
              </Link>

            </div>


            {/* Visual Card */}

            <div className="relative mx-auto w-full max-w-md lg:ml-auto">

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[35px]
                  bg-[#0C463C]
                  p-7
                  shadow-xl
                  sm:p-9
                "
              >

                {/* Decorative circles */}

                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-amber-400/20"></div>

                <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-white/5"></div>


                <FaQuoteLeft className="relative text-3xl text-amber-300" />

                <p className="relative mt-5 text-2xl font-semibold leading-9 text-white sm:text-3xl">
                  Every book opens a door to another world.
                </p>

                <div className="relative mt-8 h-px w-full bg-white/10"></div>

                <p className="relative mt-4 text-xs uppercase tracking-[0.2em] text-emerald-100/60">
                  The Bookoria Philosophy
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= VALUES ================= */}

      <div className="container mx-auto px-5 py-14 sm:py-20">

        <div className="mb-10 text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            What We Believe
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Built For Book Lovers
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Everything we do is centered around making your
            reading journey more enjoyable.
          </p>

        </div>


        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">

          {/* Mission */}

          <div
            className="
              group
              rounded-3xl
              border border-slate-100
              bg-white
              p-6
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              sm:p-7
            "
          >

            <div
              className="
                flex h-12 w-12
                items-center justify-center
                rounded-2xl
                bg-[#EEFCFA]
                text-xl
                text-[#0C463C]
                transition
                group-hover:bg-[#0C463C]
                group-hover:text-white
              "
            >
              <FaBookOpen />
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Our Mission
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              To make discovering and enjoying books easier,
              more accessible, and more exciting for every reader.
            </p>

          </div>


          {/* Collection */}

          <div
            className="
              group
              rounded-3xl
              border border-slate-100
              bg-white
              p-6
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              sm:p-7
            "
          >

            <div
              className="
                flex h-12 w-12
                items-center justify-center
                rounded-2xl
                bg-amber-50
                text-xl
                text-amber-600
                transition
                group-hover:bg-amber-400
                group-hover:text-[#0C463C]
              "
            >
              <FaStar />
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Our Collection
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              From fantasy and romance to classics and
              self-development, there's something for every taste.
            </p>

          </div>


          {/* Promise */}

          <div
            className="
              group
              rounded-3xl
              border border-slate-100
              bg-white
              p-6
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              sm:p-7
            "
          >

            <div
              className="
                flex h-12 w-12
                items-center justify-center
                rounded-2xl
                bg-red-50
                text-xl
                text-red-500
                transition
                group-hover:bg-red-500
                group-hover:text-white
              "
            >
              <FaHeart />
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Our Promise
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              We aim to create a smooth experience that helps
              you discover books you'll truly love.
            </p>

          </div>

        </div>

      </div>


      {/* ================= WHY BOOKORIA ================= */}

      <div className="px-5 pb-14 sm:pb-20">

        <div
          className="
            mx-auto
            max-w-6xl
            overflow-hidden
            rounded-[32px]
            bg-[#0C463C]
            shadow-xl
          "
        >

          <div className="grid lg:grid-cols-2">

            {/* Left */}

            <div className="p-7 sm:p-10 lg:p-12">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                Why Bookoria?
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                A little place for
                <span className="text-amber-300">
                  {" "}big stories.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-emerald-100/70">
                We believe choosing a book should be just as
                enjoyable as reading it. That's why we keep
                our experience simple, welcoming, and focused
                on discovering great stories.
              </p>

            </div>


            {/* Right */}

            <div className="bg-white/5 p-7 sm:p-10 lg:p-12">

              <div className="space-y-5">

                <div className="flex gap-4">

                  <span className="text-lg text-amber-300">
                    ✓
                  </span>

                  <div>
                    <h3 className="font-semibold text-white">
                      Carefully Selected
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-emerald-100/60">
                      Categories and books chosen with readers in mind.
                    </p>
                  </div>

                </div>


                <div className="flex gap-4">

                  <span className="text-lg text-amber-300">
                    ✓
                  </span>

                  <div>
                    <h3 className="font-semibold text-white">
                      Simple Experience
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-emerald-100/60">
                      Browse, discover, and find your next book easily.
                    </p>
                  </div>

                </div>


                <div className="flex gap-4">

                  <span className="text-lg text-amber-300">
                    ✓
                  </span>

                  <div>
                    <h3 className="font-semibold text-white">
                      For Every Reader
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-emerald-100/60">
                      Stories for different interests, moods, and journeys.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= FINAL CTA ================= */}

      <div className="px-5 pb-16 sm:pb-20">

        <div className="mx-auto max-w-3xl text-center">

          <FaBookOpen className="mx-auto text-3xl text-[#0C463C]" />

          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            Ready to find your next story?
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Your next favorite book might be just one click away.
          </p>

          <Link
            to="/shop"
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#0C463C]
              px-7 py-3.5
              text-sm
              font-semibold
              text-white
              shadow-md
              transition-all
              hover:-translate-y-1
              hover:shadow-lg
            "
          >
            Browse Books
            <FaArrowRight className="text-xs" />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default About;