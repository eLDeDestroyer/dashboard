import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Trash } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import { categories } from "../data/ProductDetail";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  // STATE
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(0);
  const [nextDayPrice, setNextDayPrice] = useState(0);
  const [useNextDay, setUseNextDay] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [subDetail, setSubDetail] = useState([]);
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(null);

  const fileInputRef = useRef(null);

  // FETCH PRODUCT
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8000/api/admin/products/${id}`);
        const data = res.data.data; // sesuaikan dengan struktur API
        console.log(data)
        setTitle(data.title || "");
        setDescription(data.description || "");
        setCategory(data.category || "");
        setPrice(data.price || 0);
        setNextDayPrice(data.price_next_day || 0);
        setUseNextDay(data.price_next_day ? true : false);
        setIsAvailable(data.is_available);
        setSubDetail(data.sub_detail || []);
        setImages(data.image_path || []);
      } catch (err) {
        console.error("Error fetching product:", err);
        alert("Gagal mengambil data produk.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // IMAGE HANDLER
  const handleImageClick = (idx) => {
    setCurrentImageIndex(idx);
    fileInputRef.current.click();
  };

  const handleAddImage = () => {
    setCurrentImageIndex(images.length);
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const tempImages = [...images];
      if (currentImageIndex < images.length) {
        tempImages[currentImageIndex] = event.target.result;
      } else {
        tempImages.push(event.target.result);
      }
      setImages(tempImages);
      setCurrentImageIndex(null);
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateProduct = async () => {
    try {
      setLoading(true);

      // 1. Upload semua images ke Cloudinary dan dapatkan URL
      const uploadedImages = await Promise.all(
        images.map(async (img) => {
          // Jika img masih Data URL atau base64
          if (img.startsWith("data:")) {
            const formData = new FormData();
            formData.append("file", img);
            formData.append("upload_preset", "ukk_gua_kelas");

            const res = await axios.post(
              "https://api.cloudinary.com/v1_1/dz1ztoqdf/image/upload",
              formData
            );

            return res.data.secure_url; // URL Cloudinary
          }
          // Jika sudah URL Cloudinary, gunakan langsung
          return img;
        })
      );

      // 2. Mapping category ke category_id (index + 1)
      const categoryIndex = categories.indexOf(category);
      const category_id = categoryIndex >= 0 ? categoryIndex + 1 : null;

      if (!category_id) {
        alert("Kategori tidak valid!");
        return;
      }

      // 3. Prepare payload
      const payload = {
        product: {
          id: id,
          name: title,
          description: description,
          is_available: isAvailable,
          category_id: category_id,
        },
        prices: {
          normal_price: price,
          next_day: useNextDay ? nextDayPrice : 0,
          is_normal: true,
        },
        sub_detail_product: subDetail,
        product_image: uploadedImages,
      };

      // 4. Kirim ke API update
      const res = await axios.patch(
        "http://localhost:8000/api/admin/products/update",
        payload
      );

      console.log(res.data);
      alert("Produk berhasil diupdate!");
      navigate(-1); // Kembali ke halaman sebelumnya
    } catch (err) {
      console.error(err);
      alert("Gagal update produk!");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Apakah kamu yakin ingin menghapus produk ini?")) return;

    try {
      setLoading(true);
      await axios.delete(`http://localhost:8000/api/admin/products/delete/${id}`);
      alert("Produk berhasil dihapus!");
      navigate(-1); // kembali ke halaman sebelumnya
    } catch (err) {
      console.error("Gagal menghapus produk:", err);
      alert("Gagal menghapus produk!");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6 text-white">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        {/* Back */}
        <button
          className="flex items-center gap-2 mb-6 text-sm text-blue-300 hover:underline"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-5rem)]">
          {/* LEFT: IMAGES */}
          <div className="flex flex-col gap-4 flex-1">
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-full h-32">
                  <img
                    src={img}
                    onClick={() => handleImageClick(idx)}
                    className="w-full h-full object-cover rounded-lg cursor-pointer"
                    alt={`thumb-${idx}`}
                  />
                  <button
                    type="button"
                    onClick={() => setImages(images.filter((_, i) => i !== idx))}
                    className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
                  >
                    <Trash size={12} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddImage}
                className="w-full h-32 flex items-center justify-center border-2 border-dashed border-gray-400 rounded-lg text-gray-400 hover:text-white hover:border-blue-500 transition"
              >
                <Plus size={20} />
              </button>
            </div>
            <button
              type="button"
              onClick={handleUpdateProduct}
              className="mt-6 px-6 py-2 bg-green-600 rounded-md hover:bg-green-700 transition"
            >
              Update Product
            </button>
              <button
              type="button"
              onClick={handleDelete}
              className="mt-6 px-6 py-2 bg-red-600 rounded-md hover:bg-red-700 transition"
            >
              Delete Product
            </button>
          </div>

          {/* RIGHT: INPUT FORM */}
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <label className="block text-white mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600"
              />
            </div>

            <div>
              <label className="block text-white mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600 h-40"
              />
            </div>

            <div>
              <label className="block text-white mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600"
              >
                <option value="">Select Category</option>
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-white mb-1">Normal Price</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(parseInt(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600"
                />
              </div>
              <div className="flex-1">
                <label className="block text-white mb-1">Next Day Price</label>
                <input
                  type="number"
                  value={useNextDay ? nextDayPrice : 0}
                  onChange={(e) => setNextDayPrice(parseInt(e.target.value))}
                  disabled={!useNextDay}
                  className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-white mb-1">Next Day Option</label>
              <select
                value={useNextDay ? "1" : "0"}
                onChange={(e) => setUseNextDay(e.target.value === "1")}
                className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600 mb-4"
              >
                <option value="1">Use Next Day</option>
                <option value="0">Do Not Use Next Day</option>
              </select>
            </div>

            <div>
              <label className="block text-white mb-1">Status</label>
              <select
                value={isAvailable ? "1" : "0"}
                onChange={(e) => setIsAvailable(e.target.value === "1")}
                className="w-full px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600"
              >
                <option value="1">Available</option>
                <option value="0">Unavailable</option>
              </select>
            </div>

            <div>
              <label className="block text-white mb-2">Sub Detail</label>
              {subDetail.map((sub, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={sub}
                    onChange={(e) =>
                      setSubDetail(subDetail.map((s, i) => (i === idx ? e.target.value : s)))
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-[#1B1F3B] text-white border border-gray-600"
                  />
                  <button
                    type="button"
                    onClick={() => setSubDetail(subDetail.filter((_, i) => i !== idx))}
                    className="bg-red-500 p-1 rounded hover:bg-red-600"
                  >
                    <Trash size={16} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setSubDetail([...subDetail, ""])}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition"
              >
                <Plus size={16} /> Add Sub Detail
              </button>
            </div>
          </div>
        </div>

        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
        />
      </main>
    </div>
  );
}
