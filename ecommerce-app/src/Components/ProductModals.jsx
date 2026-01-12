import React from "react";
import { X, ShoppingCart, Check } from "lucide-react";
import { useCart } from "../Context/CartContext";

const ProductModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();

  if (!isOpen || !product) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8">
        <button onClick={onClose} className="absolute top-4 right-4 cursor-pointer">
          <X />
        </button>

        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="mb-4 text-gray-600">{product.description}</p>

        <p className="text-3xl font-bold mb-4">${product.price}</p>

        {
          product.features?.length > 0 && (
            <ul className="mb-6 space-y-2">
              { 
                product.features.map((f, index) => (
                  <li key={index} className="flex gap-2">
                    <Check className="text-green-500" />
                    {f}
                  </li>
                ))
              }
            </ul>
          )
        }

        <button
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white py-3 rounded-lg flex justify-center gap-2">
          <ShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductModal;