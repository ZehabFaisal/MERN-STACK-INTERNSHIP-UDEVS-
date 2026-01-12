import React from 'react';
import { CheckCircle } from 'lucide-react';
import About_Image from '../assets/About-Image.avif';
const About = () => {
  const features = [
    'Premium Quality Products',
    'Fast & Free Shipping',
    '24/7 Customer Support',
    'Secure Payment Options'
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">   
          <div>
            <img src={About_Image} alt="About ShopHub" className="rounded-2xl shadow-2xl lg:w-125 lg:h-115" />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About ShopFusion
            </h2>
            <p className="text-md text-gray-600 mb-6 text-justify">
              We are committed to bringing you the best products at the most competitive prices.
            </p> 

            <p className="text-gray-600 text-md mb-8 text-justify">
              With over 10 years of experience in e-commerce, we understand what our customers need. 
              Our mission is to provide a seamless shopping experience with high-quality products, 
              excellent customer service, and fast delivery.
            </p>

            <div className="space-y-4">
              {
                features.map((f, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="text-md text-gray-700">{f}</span>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;