import React from "react";
import { FaTrash, FaPlus, FaMinus, FaWhatsapp } from "react-icons/fa";
import { useApp } from "../context/AppContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } =
    useApp();

  const handleWhatsAppOrder = () => {
    const itemsText = cart
      .map(
        (item) =>
          `${item.name} (Qty: ${item.quantity}) - $${(
            item.price * item.quantity
          ).toLocaleString()}`
      )
      .join("%0A");

    const total = getCartTotal();
    const message = `Order Details:%0A%0A${itemsText}%0A%0ATotal: $${total.toLocaleString()}%0A%0APlease process this order.`;

    window.open(
      `https://wa.me/923131479559?text=${message}`,
      "_blank"
    );
  };

  if (cart.length === 0) {
    return (
      <section id="cart" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">Your Cart</h2>
          <div className="max-w-md mx-auto">
            <div className="text-6xl text-gray-300 mb-4">🛒</div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-4">
              Your cart is empty
            </h3>
            <p className="text-gray-500 mb-8">
              Discover our luxury watch collection and add some timeless pieces
              to your cart.
            </p>
            <button
              onClick={() =>
                document
                  .getElementById("best-selling")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer bg-amber-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-amber-500 transition-colors duration-300"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cart" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
          Your Cart
        </h2>

        <div className="space-y-6 mb-10">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 rounded-2xl p-6 shadow-lg flex items-center space-x-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1547996160-81dfd9c4b2cd?w=200&h=200&fit=crop";
                }}
              />

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-amber-500 font-bold text-lg">
                  ${item.price.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="cursor-pointer w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <FaMinus className="text-sm" />
                </button>

                <span className="text-lg font-semibold w-8 text-center">
                  {item.quantity}
                </span>

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="cursor-pointer w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <FaPlus className="text-sm" />
                </button>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold text-amber-500">
                  ${(item.price * item.quantity).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="cursor-pointer p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-white rounded-2xl p-8 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <span className="text-2xl text-gray-900 font-bold">Total:</span>
            <span className="text-3xl font-bold text-gray-900">
              ${getCartTotal().toLocaleString()}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={clearCart}
              className="cursor-pointer flex-1 bg-white text-red-600 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors duration-300 border-2 border-red-600"
            >
              Clear Cart
            </button>

            <button
              onClick={handleWhatsAppOrder}
              className="cursor-pointer flex-1 bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 flex items-center justify-center space-x-2 border-2 border-green-600"
            >
              <FaWhatsapp className="text-xl" />
              <span>Buy Now via WhatsApp</span>
            </button>
          </div>

          <p className="text-gray-800 text-sm mt-4 text-center font-medium">
            You will be redirected to WhatsApp to complete your order.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Cart;


