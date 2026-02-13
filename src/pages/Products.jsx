import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);

  // 🔥 Redux se search text
  const searchQuery = useSelector(
    (state) => state.search.query
  );

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // 🔥 Filter logic
  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))
      ) : (
        <h1 className="text-xl font-bold col-span-full text-center">
          No products found
        </h1>
      )}
    </div>
  );
};

export default Products;
