import React, { useState } from 'react'
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Products from './Components/Products';
import About from './Components/About';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import CartAdded from './Components/CartAdded';

const App = () => {
  const [isCartOpen, setCartOpen] = useState(false);
  return (
    <div>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <Hero />
      <Products />
      <About />
      <Contact />
      <Footer />
      <CartAdded isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
export default App;