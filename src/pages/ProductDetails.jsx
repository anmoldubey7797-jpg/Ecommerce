import { useParams } from "react-router-dom";
import products from "../data/products";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const dispatch = useDispatch();

  if (!product) return <h1>Not Found</h1>;

  return (
    <div className="p-10">
      <img src={product.image} className="h-80" />
      <h1 className="text-2xl">{product.title}</h1>
      <p>₹ {product.price}</p>

      <button
        onClick={() => dispatch(addToCart(product))}
        className="bg-blue-600 text-white px-6 py-2 mt-4"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;
