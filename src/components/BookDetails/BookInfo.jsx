import {
    FiShoppingCart,
    FiHeart,
    FiStar
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const BookInfo = ({ book }) => {
    const navigate = useNavigate();
    const { addToCart, isInCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isInCart(book.id)) {
            addToCart(book);
        }

        navigate("/cart");
    };
    const { addToWishlist, isInWishlist } = useWishlist();
        const handleWishlist = (e) => {
            e.preventDefault();
            e.stopPropagation();
    
            if (!isInWishlist(book.id)) {
                addToWishlist(book);
            }
            navigate("/whishlist")
        };

    return (

        <div>

            <span className="bg-slate-100 px-4 py-2 rounded-full">

                {book.category}

            </span>

            <h1 className="mt-6 text-5xl font-bold">

                {book.title}

            </h1>

            <p className="mt-3 text-xl text-gray-500">

                ✍️ {book.author}

            </p>

            <div className="flex items-center gap-2 mt-5">

                <FiStar className="text-yellow-500 fill-yellow-500" />

                {book.rating}

            </div>

            <div className="mt-8">

                <span className="text-4xl font-bold text-emerald-600">

                    {book.price} EGP

                </span>

                <span className="ml-4 line-through text-gray-400">

                    {book.oldPrice}

                </span>

                <span className="ml-4 bg-red-600 text-white rounded px-3 py-1">

                    -{book.discount}%

                </span>

            </div>

            <p className="mt-10 leading-8 text-gray-600">

                {book.description}

            </p>

            <div className="mt-10 flex gap-5">

                <button className="flex items-center gap-2 bg-[#2C241D] text-white px-8 py-4 rounded-xl hover:bg-black transition"
                    onClick={handleAddToCart}>

                    <FiShoppingCart />

                    Add To Cart

                </button>

                {/* <button className="border rounded-xl px-6 hover:bg-red-500 hover:text-white transition">

                    <FiHeart size={24} />

                </button> */}
                <button
                                                onClick={handleWishlist}
                    className={`rounded-xl border-xl px-6  hover:bg-red-500 hover:text-white transition-all duration-500
                                   ${isInWishlist(book.id)
                        ? "bg-red-500 text-white hover:bg-red-700"
                                                        : "bg-white/10 hover:bg-red-700 hover:text-white"}`}
                                            >
                    <FaHeart size={24} />
                                            </button>

            </div>

            <div className="mt-10">

                {

                    book.stock > 0 ?

                        <span className="text-green-600 font-semibold">

                            In Stock ({book.stock})

                        </span>

                        :

                        <span className="text-red-600">

                            Out Of Stock

                        </span>

                }

            </div>

        </div>

    );

};

export default BookInfo;