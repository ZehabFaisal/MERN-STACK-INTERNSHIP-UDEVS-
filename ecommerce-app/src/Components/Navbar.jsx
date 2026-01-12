import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../Context/CartContext';

const Navbar = ({ onCartOpen }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);
    const { cartItems } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const links = [
        { name: 'Home', href: '#home' },
        { name: 'Products', href: '#products' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
        { name: 'Footer', href: '#footer' }
    ];

    const handleClick = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);

        if (element) {
            const offset = 25;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            setIsMenuOpen(false);
        }
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${
            hasScrolled ? 'bg-white shadow-lg' : 'bg-white shadow-md'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center space-x-2">
                        <Store className="h-8 w-8 text-blue-600" />
                        <span className="text-2xl font-bold text-gray-800">ShopFusion</span>
                    </div>

                    <div className="hidden md:flex items-center space-x-10">
                        {links.map((l) => (
                            <a
                                key={l.name}
                                href={l.href}
                                onClick={(e) => handleClick(e, l.href)}
                                className="text-gray-700 hover:text-blue-600 font-medium"
                            >
                                {l.name}
                            </a>
                        ))}

                        <button
                            onClick={onCartOpen}
                            className="relative text-gray-700 hover:text-blue-600"
                        >
                            <ShoppingCart className="h-5 w-5 cursor-pointer" />
                            {totalQty > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                                    {totalQty}
                                </span>
                            )}
                        </button>
                    </div>

                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-gray-700 hover:text-blue-600"
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {isMenuOpen && (
                    <div className="md:hidden pb-4">
                        {links.map((l) => (
                            <a
                                key={l.name}
                                href={l.href}
                                onClick={(e) => handleClick(e, l.href)}
                                className="block py-2 text-gray-700 hover:text-blue-600 font-medium"
                            >
                                {l.name}
                            </a>
                        ))}

                        <button
                            onClick={() => {
                                onCartOpen();
                                setIsMenuOpen(false);
                            }}
                            className="flex items-center space-x-2 py-2 text-gray-700 hover:text-blue-600">
                            <ShoppingCart className="h-5 w-5" />
                            <span>Cart</span>
                            {
                                totalQty > 0 && (
                                    <span className="ml-2 bg-red-500 text-white text-xs px-2 rounded-full">
                                        {totalQty}
                                    </span>
                                )
                            }
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;