import React from "react";
import { useWishlist } from "../context/WishlistContext";
import BookCard from "../components/BookCard";
import { FaTrash } from "react-icons/fa";

export const Whishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-semibold mb-10 tracking-wide">Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <p className="text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistItems.map((book) => (
            <div key={book.id} className="relative">
              <BookCard book={book} />

              {/* زر الحذف */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  removeFromWishlist(book.id);
                }}
                className="absolute top-3 right-3 rounded-full bg-red-500 p-2 text-white shadow-md hover:bg-red-600 z-20"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Whishlist;