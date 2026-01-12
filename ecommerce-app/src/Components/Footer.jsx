import React from 'react';
import { Store, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
const Footer = () => {
    const quickLinks = ['Home', 'Products', 'About', 'Contact'];
    const customerService = ['Help Center', 'Track Order', 'Returns', 'Shipping Info'];
    const legal = ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Disclaimer'];

    const scrollToSection = (sectionName) => {
        const element = document.querySelector(`#${sectionName.toLowerCase()}`);
        if (element) {
            const offset = 25;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <footer id='footer' className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <Store className="h-8 w-8 text-blue-400" />
                            <span className="text-2xl font-bold">ShopFusion</span>
                        </div>

                        <p className="text-gray-400 mb-6">
                            Your ultimate shopping destination <br /> for quality products at the best prices.
                        </p>

                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4 underline">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link}>
                                    <button
                                        onClick={() => scrollToSection(link)}
                                        className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer" >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4 underline">Customer Service</h3>
                        <ul className="space-y-2">
                            {customerService.map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-400 hover:text-blue-400">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4 underline">Legal</h3>
                        <ul className="space-y-2">
                            {legal.map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-400 hover:text-blue-400">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-white cursor-pointer hover:scale-90 text-xl">
                        &#169; 2026 ShopFusion, Created by <span className='text-blue-600'> Zehab Faisal </span>. All Rights
                        Reserved!
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;