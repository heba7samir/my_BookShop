import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();
export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState(() => {
        const savedWishlist = localStorage.getItem("wishlist");
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });
    

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    const addToWishlist = (book) => {
        setWishlistItems((prev) => {
            const exists = prev.find((item) => item.id === book.id);
            if (exists) return prev;
            return [...prev, book];
        });
    };

    const removeFromWishlist = (id) => {
        setWishlistItems((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const isInWishlist = (id) => {
        return wishlistItems.some((item) => item.id === id);
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);