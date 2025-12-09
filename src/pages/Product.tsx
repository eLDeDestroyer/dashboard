import React, { useState, useEffect } from "react";
import { Eye, Heart, Info, Search, Plus } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

export default function Product() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

const categories = [
  { id: 1, name: "Tenda & Shelter" },
  { id: 2, name: "Tas & Penyimpanan" },
  { id: 3, name: "Tidur & Kenyamanan" },
  { id: 4, name: "Memasak & Perlengkapan Makan" },
  { id: 5, name: "Pakaian & Perlindungan Diri" },
  { id: 6, name: "Penerangan & Elektronik" },
  { id: 7, name: "Aksesoris & Perlengkapan Pendakian" },
];


  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== "all") params.category_id = category;
      if (search) params.title = search;

      const res = await axios.get("http://localhost:8000/api/admin/products", { params });
      setProducts(res.data.data); // pastikan struktur response sesuai
    } catch (error) {
      console.log(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Product List</h1>
          <button
            className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition"
            onClick={() => window.location.href="/product/add"}
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* FILTERS */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2 bg-[#1B1F3B] px-3 py-2 rounded-lg border border-[#1d2639]">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none text-white text-sm"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-[#1B1F3B] border border-[#1d2639] px-3 py-2 rounded-lg text-sm"
          >
            <option value="all">ALL</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* PRODUCT GRID SCROLLING */}
        <div className="h-[80vh] overflow-y-auto pr-3 custom-scrollbar">
          {loading ? (
            <div className="text-white p-4">Loading...</div>
          ) : products.length === 0 ? (
            <div className="text-white p-4">No products found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#1B1F3B] border border-[#1d2639] rounded-xl p-3 shadow hover:shadow-lg hover:-translate-y-1 transition"
                >
                  <div className="w-full h-40 rounded-lg overflow-hidden mb-3">
                    <img src={item.image_path} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  <h2 className="font-semibold text-lg mb-1">{item.name}</h2>

                  <p className="text-blue-300 text-sm">
                    Normal: Rp {parseInt(item.normal_price).toLocaleString("id-ID")}
                  </p>

                  <p className="text-yellow-300 text-sm mb-2">
                    Next Day: Rp {parseInt(item.next_day).toLocaleString("id-ID")}
                  </p>

                  <p
                    className={`text-xs font-semibold mb-3 ${
                      item.is_available ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {item.is_available ? "Available" : "Unavailable"}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-300 mb-4">
                    <span className="flex items-center gap-1">
                      <Eye size={14} /> {item.total_sees}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart size={14} /> {item.total_likes}
                    </span>
                  </div>

                  <button
                    className="w-full py-2 bg-blue-600 rounded-md text-sm hover:bg-blue-700 transition flex items-center justify-center gap-1"
                    onClick={() => window.location.href=`/product/${item.id}`}
                  >
                    <Info size={14} /> Detail
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
