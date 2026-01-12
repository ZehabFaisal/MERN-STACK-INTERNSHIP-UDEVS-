import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      content: 'ABC Road Johar Town, Lahore'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@ShopFusion.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+92 32145678910'
    }
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600">
            We'd love to hear from you
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 cursor-pointer">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            
            return (
                <div
                    key={index}
                    className="bg-blue-200 p-8 rounded-xl hover:shadow-xl transition-all duration-300 
                        hover:-translate-y-2 text-center hover:bg-gray-300 hover:text-white" >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 
                        rounded-full mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-black mb-3">
                    {item.title}
                    </h3>
                    
                    <p className="text-black">
                    {item.content}
                    </p>
                </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;