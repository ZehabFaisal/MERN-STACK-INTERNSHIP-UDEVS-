import { X } from "lucide-react";
import { useCart } from "../Context/CartContext";
const CartAdded = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart } = useCart();
  if(!isOpen) {
    return null;
  }
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />

      <div className="w-96 bg-white p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 cursor-pointer">
          <X />
        </button>

        <h2 className="text-2xl underline text-center mt-5 font-bold mb-10">Your Cart</h2>

        { 
          cartItems.length === 0 && <p className="text-red-700 text-center"> Cart is empty </p>
        }

        {cartItems.map(item => (
          <div key={item.id} className="flex justify-between mb-4">
            <div>
              <h3>{item.name}</h3>
              <p>Qty: {item.quantity}</p>
              <p>${item.price}</p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500" >
              Remove
            </button>
          </div>
        ))}

        <div className="font-bold mt-6 text-center">Total: ${total}</div>
      </div>
    </div>
  );
};

export default CartAdded;