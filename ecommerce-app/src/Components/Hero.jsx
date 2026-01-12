import React from 'react';
import { ArrowRight } from 'lucide-react';
import Hero_Image from '../assets/Hero-Image.jfif';

const Hero = () => {
    const scrollToProducts = () => {
        const element = document.querySelector('#products');
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-blue-600 via-purple-600
        to-purple-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <div className="text-white">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                            Discover Amazing Products
                        </h1>

                        <p className="text-sm md:text-xl mb-8 text-blue-100">
                            Shop the latest trends with unbeatable prices. Your perfect shopping experience
                            starts here!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={scrollToProducts}
                                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold
                                    hover:bg-blue-50 transition-all flex items-center justify-center 
                                    space-x-2 cursor-pointer">
                                <span>Shop Now</span>
                                <ArrowRight className="h-5 w-5" />
                            </button>

                            <button className="border-2 border-white text-white px-8 py-4 rounded-lg 
                                font-semibold hover:bg-white hover:text-blue-600 transition-all
                                cursor-pointer">
                                Learn More
                            </button>
                        </div>
                    </div>

                    <div>
                        <img
                            src={Hero_Image} alt="Hero Section Image"
                            className="rounded-2xl hover:scale-90 shadow-2xl cursor-pointer" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;