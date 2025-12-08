import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

 

  // Fetch products from backend
  useEffect(() => {
    fetch("http://localhost:3000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-[1300px] mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800 text-center">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Link to={`/products/${product._id}`}>
            <div
              key={product._id}
              className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              {/* Image */}
              <div className="overflow-hidden h-56">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="p-4 flex flex-col justify-between h-44">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 hover:text-indigo-600 transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {product.category}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-indigo-600 font-bold text-lg">
                    ${product.price}
                  </span>
                  <button className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm hover:bg-indigo-700 transition"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
