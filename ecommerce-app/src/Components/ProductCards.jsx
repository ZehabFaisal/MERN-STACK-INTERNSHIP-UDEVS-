import React from 'react';
import { Eye } from 'lucide-react';

const ProductCards = ({ product, onViewClick }) => {
  if (!product) {
    return null;
  }

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl
      transition-all duration-300 hover:-translate-y-2"
    >
      <div className="relative overflow-hidden h-64">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />

        {product.badge && (
          <span
            className={`absolute top-3 right-3 px-3 py-1 rounded-full
            font-semibold text-sm text-white ${
              product.badge === 'Sale' ? 'bg-red-500' : 'bg-green-600'
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-xl text-gray-800 mb-2">
          {product.name}
        </h3>

        <p className="text-sm mb-4 text-gray-600">
          {product.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-500">
            ${product.price}
          </span>

          <button
            onClick={() => onViewClick(product)}
            className="flex items-center space-x-2 bg-blue-500 text-white
            px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Eye className="h-4 w-4 cursor-pointer" />
            <span>View</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCards;
