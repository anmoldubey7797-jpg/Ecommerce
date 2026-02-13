import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart, addToCart } from "../redux/cartSlice";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  

  const total = items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  if (items.length === 0)
    return <div className="flex flex-col items-center justify-center h-[60vh] gap-10 ">
        <h1 className="text-center text-3xl font-bold ">Please Select an Item </h1>
        <Link to='/products'>
        <button className="bg-blue-600 text-white px-6 py-2 rounded">
          Go to Products
        </button>
        </Link> 
      </div> 
        

  return (
    <div className="p-10">
      {items.map(i => (
        <div
          key={i.id}
          className="flex items-center justify-between mb-4 border-b pb-4"
        >
          {/* IMAGE */}
          <img
            src={i.image}
            alt={i.title}
            className="w-20 h-20 object-cover rounded"
          />

          {/* TITLE + PRICE */}
          <div className="flex-1 ml-4">
            <h2 className="font-semibold">{i.title}</h2>
            <p>₹ {i.price}</p>

            {/* QTY */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => dispatch(decreaseQty(i.id))}
                className="px-2 bg-gray-300"
              >
                -
              </button>
              <span>{i.quantity}</span>
              <button
                onClick={() => dispatch(increaseQty(i.id))}
                className="px-2 bg-gray-300"
              >
                +
              </button>
            </div>
          </div>

          {/* REMOVE */}
          <button
            onClick={() => dispatch(removeFromCart(i.id))}
            className="text-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">
         Total: ₹ {total.toFixed(2)}
      </h2>

      <Link to="/checkout">
        <button className="bg-green-600 text-white px-6 py-2 mt-4 ">
          Checkout
        </button>
      </Link>
      <span>
      <Link to="/products">
        <button className="bg-orange-300 text-white px-6 py-2 mt-4 ml-10">
          Buy More 
        </button>
      </Link>
      </span>
      
    </div>
  );
};

export default Cart;
