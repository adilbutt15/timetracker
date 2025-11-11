import React from "react";
import { FaHeart, FaShoppingCart, FaRegHeart } from "react-icons/fa";
import { useApp } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const { addToCart, toggleFavorite, favorites } = useApp();
  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-amber-300">
      <div className="relative h-64 bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full cursor-pointer ${
            isFavorite
              ? "bg-red-500 text-white shadow-lg"
              : "bg-white text-gray-500 hover:bg-red-500 hover:text-white shadow-lg"
          }`}
        >
          {isFavorite ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="absolute bottom-3 left-3 bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-600 transition-all duration-200 flex items-center space-x-2 text-sm shadow-lg cursor-pointer"
        >
          <FaShoppingCart size={14} />
          <span>Add to Cart</span>
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg mb-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-3 min-h-[40px]">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-amber-600">
            ${product.price.toLocaleString()}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-900 transition-colors duration-200 text-sm cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
