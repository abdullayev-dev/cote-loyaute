"use client";

import { useCart } from "../../Context/CardContext";

const CartPage = () => {
  const { cart, removeFromCart, totalItems, totalPrice } = useCart();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Savatcha</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Savatcha bo‘sh.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.uid}
              className="flex items-center justify-between bg-white p-4 rounded shadow"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price}</p>
                  <p className="text-sm text-gray-500">{item.gender}</p>
                  <p className="text-sm text-gray-500">Soni: {item.quantity}</p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.uid)}
                className="text-red-500 hover:underline"
              >
                O‘chirish
              </button>
            </div>
          ))}

          <div className="text-right mt-6">
            <p className="text-lg font-bold">
              Umumiy: ${totalPrice.toFixed(2)}
            </p>
            <button className="mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
              Xaridni yakunlash
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
