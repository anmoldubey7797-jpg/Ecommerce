import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const Home = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <div className="bg-purple-300 text-white text-center py-8">
        <h1 className="text-6xl font-bold mb-4 ">
          Welcome to <span className="text-purple-900">Apna Mart</span> 
        </h1>
        <p className="text-white-500 mb-6 ">
          Welcome to your one-stop destination for smart, fast, and delightful online shopping
        </p>
        <Link
          to="/products"
          className="bg-blue-600 px-6 py-2 rounded text-white"
        >
           Shop Now
        </Link>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="p-10">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.slice(0, 3).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* WHY SHOP */}
      <div className="bg-gray-100 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center px-10">
          <div>
            <h3 className="font-bold text-lg"> Fast Delivery</h3>
            <p>Quick & reliable shipping</p>
          </div>
          <div>
            <h3 className="font-bold text-lg"> Best Prices</h3>
            <p>Affordable & genuine products</p>
          </div>
          <div>
            <h3 className="font-bold text-lg"> Secure Payment</h3>
            <p>100% safe checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
