import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const Cart = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4">

        <h2 className="text-4xl font-semibold mb-4">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mb-8 text-center">
          Looks like you haven't added any products yet.
        </p>

        <NavLink
          to="/shop"
          className="rounded-xl bg-[#D97706] px-8 py-3 text-white transition hover:bg-[#B45309]"
        >
          Continue Shopping
        </NavLink>

      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-24 px-6">

      <h1 className="text-4xl font-bold mb-12">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-10">

        {/* Products */}

        <div className="space-y-6">



          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 border-b py-4">
              <img src={item.image} alt={item.title} className="w-20 h-28 object-cover rounded-lg" />

              <div className="flex-1">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.author}</p>
                <p className="mt-2 font-bold text-emerald-600">
                  {item.price} EGP
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="rounded-lg border px-3 py-1"
                >
                  -
                </button>

                <span className="min-w-[30px] text-center font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="rounded-lg border px-3 py-1"
                >
                  +
                </button>
              </div>

              <p className="w-24 text-right font-bold">
                {item.price * item.quantity} EGP
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-[#D97706] hover:text-[#B45309]"
              >
                Remove
              </button>
            </div>
          ))}

        </div>

        {/* Order Summary */}

        <div className="h-fit rounded-2xl border shadow-sm p-6 sticky top-24">

          <h2 className="text-2xl font-semibold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between text-lg mb-6">
            <span>Total</span>

            <span className="font-bold">
              {totalPrice.toFixed(2)} EGP
            </span>
          </div>

          <div className="flex flex-col gap-4">

            <NavLink
              to="/shop"
              className="rounded-xl border border-[#0b755b] py-3 text-center font-medium transition hover:border-[#0d9e7a] hover:text-[#0d9e7a]"
            >
              Continue Shopping
            </NavLink>

            <NavLink to={"/checkout"}
              className="rounded-xl bg-[#0b755b]  py-3 text-white text-center font-medium transition hover:bg-[#0d9e7a]"
            >
              Check Out
            </NavLink>

            <button
              onClick={clearCart}
              className="rounded-xl border py-3 font-medium transition hover:bg-gray-100"
            >
              Clear Cart
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};