import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const adminToken = localStorage.getItem("adminToken");

  // Fetch all products (protected route)
  useEffect(() => {
    if (!adminToken) {
      navigate("/admin/login"); // redirect if no token
      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products", {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        });
        setProducts(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load products");
      }
    };

    fetchProducts();
  }, [adminToken, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-bold">{product.name}</h2>
            <p>${product.price}</p>
            {/* You can later add Edit/Delete buttons here */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
