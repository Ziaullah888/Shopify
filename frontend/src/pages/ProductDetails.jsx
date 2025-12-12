import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setMainImage(data.images[0]); // set first image as main
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!product)
    return <div className="text-center mt-20">Product not found</div>;

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-12">
      {/* Product Images */}
      <div className="md:w-1/2 flex flex-col gap-4">
        {/* Main Image */}
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-96 md:h-[500px] object-cover transform transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Thumbnails */}
        <div className="flex gap-4 mt-4 overflow-x-auto">
          {product.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`thumbnail-${i}`}
              onClick={() => setMainImage(img)}
              className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition ${
                mainImage === img ? "border-indigo-600" : "border-gray-200"
              } hover:border-indigo-500`}
            />
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div className="md:w-1/2 flex flex-col gap-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          {product.name}
        </h1>
        <p className="text-gray-500">{product.category}</p>

        {/* Price & Stock */}
        <div className="flex items-center gap-6">
          <span className="text-indigo-600 font-bold text-3xl">
            ${product.price}
          </span>
          <span
            className={`font-medium ${
              product.stock > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
          </span>
        </div>

        <p className="text-gray-700">{product.description}</p>

        {/* Variants */}
        {product.variants && product.variants.length > 0 && (
          <div className="mt-2">
            <h3 className="font-semibold mb-2">Variants:</h3>
            <div className="flex gap-3 flex-wrap">
              {product.variants.map((v, i) => (
                <span
                  key={i}
                  className="px-3 py-1 border rounded-full text-sm bg-gray-100 hover:bg-indigo-50 cursor-pointer transition"
                >
                  {v.color} / {v.size}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold mb-3">Customer Reviews:</h3>
            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
              {product.reviews.map((review, i) => (
                <div
                  key={i}
                  className="border p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition"
                >
                  <p className="font-medium">{review.user}</p>
                  <p className="text-yellow-500">
                    {"⭐".repeat(review.rating)}{" "}
                    <span className="text-gray-300">
                      {"⭐".repeat(5 - review.rating)}
                    </span>
                  </p>
                  <p className="text-gray-600 mt-1">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-full font-medium hover:bg-indigo-700 transition transform hover:scale-105"
          disabled={product.stock === 0}
          onClick={() => navigate("/cart")}
        >
          Add to Cart
        </button>
        <button
          className="mt-4 cursor-pointer w-fit hover:text-indigo-600"
          onClick={() => navigate("/products")}
        >
          <IoArrowBack size={20}/> 
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
