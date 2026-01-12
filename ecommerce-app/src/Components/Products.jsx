import React, { useState } from 'react';
import ProductCards from './ProductCards';
import ProductModal from './ProductModals';

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const Products_Data = [
    {
      id: 1,
      name: 'Premium Watch',
      description: 'Elegant timepiece',
      price: '299.99',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      badge: 'Sale',
      features: [
        'High quality materials',
        'Water resistant',
        'Swiss movement',
        '2-year warranty',
      ],
    },
    {
      id: 2,
      name: 'Designer Sunglasses',
      description: 'UV protection',
      price: '149.99',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
      badge: 'New',
      features: [
        'UV400 protection',
        'Polarized lenses',
        'Lightweight frame',
        'Includes case',
      ],
    },
    {
      id: 3,
      name: 'Sport Sneakers',
      description: 'Comfortable fit',
      price: '89.99',
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400',
      badge: "New",
      features: [
        'Breathable material',
        'Cushioned sole',
        'Durable construction',
        'Multiple colors available',
      ],
    },
    {
      id: 4,
      name: 'Travel Backpack',
      description: 'Durable material',
      price: '69.99',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      badge: "Sale",
      features: [
        'Water resistant',
        'Multiple compartments',
        'Laptop sleeve included',
        'Ergonomic design',
      ],
    },
    {
      id: 5,
      name: 'Wireless Headphones',
      description: 'Premium sound',
      price: '199.99',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      badge: 'Sale',
      features: [
        'Active noise cancellation',
        '30-hour battery life',
        'Bluetooth 5.0',
        'Comfortable padding',
      ],
    },
    {
      id: 6,
      name: 'Luxury Perfume',
      description: 'Long lasting',
      price: '129.99',
      image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
      badge: null,
      features: [
        'Long-lasting fragrance',
        'Premium ingredients',
        'Elegant bottle design',
        '100ml volume',
      ],
    },
    {
      id: 7,
      name: 'Leather Wallet',
      description: 'Genuine leather',
      price: '49.99',
      image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
      badge: null,
      features: [
        'Genuine leather',
        'RFID protection',
        'Multiple card slots',
        'Slim design',
      ],
    },
    {
      id: 8,
      name: 'Premium Notebook',
      description: 'Quality paper',
      price: '24.99',
      image: 'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400',
      badge: 'New',
      features: [
        'Premium paper quality',
        'Hard cover protection',
        '200 lined pages',
        'Bookmark ribbon',
      ],
    },
  ];

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="products" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-center md:text-5xl font-bold text-gray-800 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-center text-gray-600">
            Check out our amazing collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 cursor-pointer">
            {
                Products_Data.map((item) => (
                    <ProductCards
                    key={item.id}
                    product={item}
                    onViewClick={handleViewProduct}
                    />
                ))
            }
        </div>
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default Products;