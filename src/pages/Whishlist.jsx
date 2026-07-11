import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export const Whishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const [addedBookId, setAddedBookId] = useState(null);

  const handleAddToCart = (book) => {
    if (!isInCart(book.id)) {
      addToCart(book);
    }

    setAddedBookId(book.id);

    setTimeout(() => {
      setAddedBookId(null);
    }, 2000);
  };

  return (
    <section className="bg-[#F8FAFC] min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              My Wishlist
            </h1>
            <p className="mt-2 text-slate-600">
              Save your favorite books and access them anytime.
            </p>
          </div>

          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow">
            {wishlistItems.length} items
          </span>
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl bg-white py-24 text-center shadow">
            <FaHeart className="text-5xl text-red-300" />
            <h2 className="mt-4 text-2xl font-semibold text-slate-900">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-slate-500">
              Start exploring books and add your favorites here.
            </p>
            <Link
              to="/shop"
              className="mt-6 rounded-xl bg-[#0C463C] px-6 py-3 text-white font-semibold transition hover:bg-[#08352D]"
            >
              Browse Books
            </Link>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistItems.map((book) => (
              <div
                key={book.id}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <Link to={`/bookdetails/${book.id}`} className="block overflow-hidden">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-5">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {book.category}
                  </span>

                  <h3 className="mt-3 line-clamp-1 text-xl font-bold text-slate-900">
                    {book.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {book.author}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-emerald-600">
                      {book.price} EGP
                    </span>

                    <div className="flex gap-2">
                      {/* Add to Cart */}
                      <button
                        onClick={() => handleAddToCart(book)}
                        className="rounded-full bg-[#0C463C] p-3 text-white transition hover:bg-[#08352D]"
                      >
                        <FaShoppingCart />
                      </button>

                      {/* Remove from Wishlist */}
                      <button
                        onClick={() => removeFromWishlist(book.id)}
                        className="rounded-full bg-red-500 p-3 text-white transition hover:bg-red-600"
                      >
                        <FaHeart />
                      </button>
                    </div>
                  </div>

                  {/* Added to Cart Message */}
                  {addedBookId === book.id && (
                    <div className="mt-3 rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-medium text-white shadow-lg">
                      Added to cart
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Whishlist;