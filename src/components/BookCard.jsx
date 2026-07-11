import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
const badgeColors = {
    "Best Seller": "bg-red-500",
    Trending: "bg-orange-500",
    Popular: "bg-sky-500",
    "Editor's Pick": "bg-purple-500",
    "New Arrival": "bg-emerald-500",
};




const BookCard = ({ book }) => {
    const navigate = useNavigate();
    const { addToCart, isInCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isInCart(book.id)) {
            addToCart(book);
        }

        // navigate("/cart");
    };
    const { addToWishlist, isInWishlist } = useWishlist();
    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isInWishlist(book.id)) {
            addToWishlist(book);
        }
        // navigate("/whishlist")
    };
    return (
        <Link
            to={`/bookdetails/${book.id}`}
            className="group relative overflow-hidden rounded-[28px] shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
        >
            {/* Book Cover */}
            <div className="relative aspect-[2/3] overflow-hidden bg-stone-200">
                <img
                    src={book.image}
                    alt={book.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                

                {/* Badge */}
                {book.badge?.length > 0 && (
                    <span
                        className={`absolute left-4 top-4 rounded-full px-4 py-1 text-xs font-semibold text-white shadow-lg ${badgeColors[book.badge[0]]}`}
                    >
                        {book.badge[0]}
                    </span>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-100 md:opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Hover Content */}
                <div className="absolute inset-x-0 bottom-0 translate-y-0 md:translate-y-full p-5 text-white transition-all duration-500 md:group-hover:translate-y-0">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur">
                        {book.category}
                    </span>

                    <h3 className="mt-3 line-clamp-2 text-xl font-bold">
                        {book.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-300">{book.author}</p>

                    <div className="mt-3 flex items-center gap-2">
                        <FaStar className="text-yellow-400" />
                        <span>{book.rating}</span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                        <span className="text-2xl font-bold text-amber-300">
                            {book.price} EGP
                        </span>

                        <span className="text-sm text-gray-400 line-through">
                            {book.oldPrice}
                        </span>

                        <span className="rounded bg-red-500 px-2 py-1 text-xs font-semibold">
                            -{book.discount}%
                        </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                        <button className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-amber-400">
                            View Details
                        </button>

                        <div className="flex gap-2">
                            <button
                                onClick={handleWishlist}
                                className={`rounded-full border border-white/30 p-3 backdrop-blur transition
                   ${isInWishlist(book.id)
                                        ? "bg-red-500 text-white"
                                        : "bg-white/10 hover:bg-red-500 hover:text-white"}`}
                            >
                                <FaHeart />
                            </button>

                            <button
                                onClick={handleAddToCart}
                                className="rounded-full border border-white/30 bg-white/10 p-3 backdrop-blur transition hover:bg-emerald-500"
                            >
                                <FaShoppingCart />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;