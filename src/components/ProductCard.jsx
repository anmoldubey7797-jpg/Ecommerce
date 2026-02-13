import { Link, useNavigate } from "react-router-dom"; 
import { useDispatch } from "react-redux";
 import { addToCart } from "../redux/cartSlice"; 


const ProductCard = ({ product }) => {
    const dispatch=useDispatch()
    const navigate=useNavigate();

    const handleAddToCart=()=>{
      dispatch(addToCart(product));
      navigate('/cart');
    }
  return (
    // <div className="border rounded-lg shadow bg-white p-4">
    <div className="
    border rounded-lg bg-white p-4
    transition-all duration-500 ease-in-out
    hover:shadow-2xl hover:-translate-y-2
    ">

      {/* IMAGE CONTAINER */}
      <div className="h-56 flex items-center justify-center overflow-hidden bg-white">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* CONTENT */}
      <h2 className="mt-4 font-semibold text-sm line-clamp-2">
        {product.title}
      </h2>

      <p className="text-lg font-bold mt-1">
        ₹ {product.price}
      </p>
      

      <button
      className="bg-blue-600 text-white w-full py-2 mt-3 rounded"
      onClick={handleAddToCart}>
     Add to Cart
    </button>
    </div>
  );
};

export default ProductCard;
