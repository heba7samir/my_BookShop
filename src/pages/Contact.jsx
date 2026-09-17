import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export const Contact = () => {
  return (
    <section className="min-h-screen bg-[#FAFCFB]">

      {/* ================= HERO ================= */}

      <div className="bg-[#EEFCFA] px-5 py-14 sm:py-16">

        <div className="container mx-auto">

          <div className="max-w-2xl">

            {/* Small Label */}

            <div className="mb-3 flex items-center gap-2">

              <span className="h-1 w-8 rounded-full bg-amber-400"></span>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0C463C]">
                Get In Touch
              </p>

            </div>


            {/* Title */}

            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">

              Let's Talk About
              <span className="text-[#0C463C]">
                {" "}Books
              </span>

            </h1>


            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Have a question, suggestion, or just want to
              talk about books? We'd love to hear from you.
            </p>

          </div>

        </div>

      </div>


      {/* ================= CONTACT CONTENT ================= */}

      <div className="container mx-auto px-5 py-12 sm:py-16">

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">


          {/* ================= LEFT SIDE ================= */}

          <div className="lg:col-span-4">

            <div className="lg:sticky lg:top-24">

              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                Contact Information
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                We'd love to hear from you.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Whether you have a question about our books,
                an order, or anything else, our team is ready
                to help.
              </p>


              {/* Contact Cards */}

              <div className="mt-8 space-y-4">


                {/* Email */}

                <div
                  className="
                    flex items-center gap-4
                    rounded-2xl
                    border border-slate-100
                    bg-white
                    p-4
                    shadow-sm
                    transition-all
                    hover:-translate-y-1
                    hover:shadow-md
                  "
                >

                  <div
                    className="
                      flex h-11 w-11
                      flex-shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-[#EEFCFA]
                      text-[#0C463C]
                    "
                  >
                    <FaEnvelope />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Email
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      hello@bookoria.com
                    </p>
                  </div>

                </div>


                {/* Phone */}

                <div
                  className="
                    flex items-center gap-4
                    rounded-2xl
                    border border-slate-100
                    bg-white
                    p-4
                    shadow-sm
                    transition-all
                    hover:-translate-y-1
                    hover:shadow-md
                  "
                >

                  <div
                    className="
                      flex h-11 w-11
                      flex-shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-amber-50
                      text-amber-600
                    "
                  >
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Phone
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      +20 100 000 0000
                    </p>
                  </div>

                </div>


                {/* Location */}

                <div
                  className="
                    flex items-center gap-4
                    rounded-2xl
                    border border-slate-100
                    bg-white
                    p-4
                    shadow-sm
                    transition-all
                    hover:-translate-y-1
                    hover:shadow-md
                  "
                >

                  <div
                    className="
                      flex h-11 w-11
                      flex-shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-emerald-50
                      text-emerald-700
                    "
                  >
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      Egypt
                    </p>
                  </div>

                </div>

              </div>


              {/* Small Quote */}

              <div
                className="
                  mt-8
                  rounded-3xl
                  bg-[#0C463C]
                  p-6
                  text-white
                  shadow-lg
                "
              >

                <span className="text-3xl text-amber-300">
                  “
                </span>

                <p className="mt-1 text-sm leading-7 text-emerald-50/80">
                  Every great story begins with a simple
                  conversation.
                </p>

              </div>

            </div>

          </div>


          {/* ================= FORM ================= */}

          <div className="lg:col-span-8">

            <div
              className="
                rounded-[28px]
                border border-slate-100
                bg-white
                p-5
                shadow-sm
                sm:rounded-[32px]
                sm:p-8
                lg:p-10
              "
            >

              {/* Form Header */}

              <div className="mb-8">

                <div className="flex items-center gap-3">

                  <div
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-xl
                      bg-[#EEFCFA]
                      text-[#0C463C]
                    "
                  >
                    <FaPaperPlane />
                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      Send us a message
                    </h2>

                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      We'll get back to you as soon as possible.
                    </p>

                  </div>

                </div>

              </div>


              {/* Form */}

              <form className="space-y-6">

                {/* Name + Email */}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  {/* Name */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="
                        w-full
                        rounded-2xl
                        border border-slate-200
                        bg-[#FAFCFB]
                        px-4 py-3.5
                        text-sm
                        text-slate-700
                        outline-none
                        transition-all
                        placeholder:text-slate-400
                        focus:border-[#0C463C]
                        focus:bg-white
                        focus:ring-4
                        focus:ring-[#0C463C]/10
                      "
                    />

                  </div>


                  {/* Email */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="
                        w-full
                        rounded-2xl
                        border border-slate-200
                        bg-[#FAFCFB]
                        px-4 py-3.5
                        text-sm
                        text-slate-700
                        outline-none
                        transition-all
                        placeholder:text-slate-400
                        focus:border-[#0C463C]
                        focus:bg-white
                        focus:ring-4
                        focus:ring-[#0C463C]/10
                      "
                    />

                  </div>

                </div>


                {/* Phone */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="
                      w-full
                      rounded-2xl
                      border border-slate-200
                      bg-[#FAFCFB]
                      px-4 py-3.5
                      text-sm
                      text-slate-700
                      outline-none
                      transition-all
                      placeholder:text-slate-400
                      focus:border-[#0C463C]
                      focus:bg-white
                      focus:ring-4
                      focus:ring-[#0C463C]/10
                    "
                  />

                </div>


                {/* Subject */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Subject
                  </label>

                  <input
                    type="text"
                    placeholder="What is your message about?"
                    className="
                      w-full
                      rounded-2xl
                      border border-slate-200
                      bg-[#FAFCFB]
                      px-4 py-3.5
                      text-sm
                      text-slate-700
                      outline-none
                      transition-all
                      placeholder:text-slate-400
                      focus:border-[#0C463C]
                      focus:bg-white
                      focus:ring-4
                      focus:ring-[#0C463C]/10
                    "
                  />

                </div>


                {/* Message */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Message
                  </label>

                  <textarea
                    rows="6"
                    placeholder="Write your message here..."
                    className="
                      w-full
                      resize-none
                      rounded-2xl
                      border border-slate-200
                      bg-[#FAFCFB]
                      px-4 py-3.5
                      text-sm
                      text-slate-700
                      outline-none
                      transition-all
                      placeholder:text-slate-400
                      focus:border-[#0C463C]
                      focus:bg-white
                      focus:ring-4
                      focus:ring-[#0C463C]/10
                    "
                  ></textarea>

                </div>


                {/* Submit */}

                <button
                  type="submit"
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-2xl
                    bg-[#0C463C]
                    px-6 py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-md
                    transition-all
                    hover:-translate-y-1
                    hover:bg-[#093a32]
                    hover:shadow-lg
                    sm:w-auto
                  "
                >

                  Send Message

                  <FaPaperPlane className="text-xs" />

                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;