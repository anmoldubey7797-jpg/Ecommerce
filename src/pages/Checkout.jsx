import { useState } from "react";

const Checkout = () => {
  const [success, setSuccess] = useState(false);

  const handlePlaceOrder = () => {
    setSuccess(true);
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      {!success ? (
        <>
          <h2 className="text-2xl font-bold mb-4">Checkout</h2>

          <input className="border p-2 w-full mb-3" placeholder="Anmol Dubey" />
          <input className="border p-2 w-full mb-3" placeholder="xyz@gmail.com" />
          <input className="border p-2 w-full mb-3" placeholder="916157XXXX" />

          <button
            onClick={handlePlaceOrder}
            className="bg-green-600 text-white w-full py-2"
          >
            Place Order
          </button>
        </>
      ) : (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-bold text-green-600">
            ✅ Order Successfully Placed
          </h2>
          <p className="mt-2">Thank you for shopping with us!</p>
        </div>
      )}
    </div>
  );
};

export default Checkout;
