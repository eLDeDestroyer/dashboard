import React, { useState, useRef } from "react";
import axios from "axios";
import { ArrowLeft, Plus, Trash } from "lucide-react";
import Sidebar from "../components/Sidebar";

const categories = [
  "Tenda & Shelter",
  "Tas & Penyimpanan",
  "Tidur & Kenyamanan",
  "Memasak & Perlengkapan Makan",
  "Pakaian & Perlindungan Diri",
  "Penerangan & Elektronik",
  "Aksesoris & Perlengkapan Pendakian",
];

export default function AddProduct() {
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [nextDayPrice, setNextDayPrice] = useState(0);
  const [useNextDay, setUseNextDay] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const [subDetail, setSubDetail] = useState<string[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number | null>(null);

  // Klik image untuk update
  const handleImageClick = (idx: number) => {
    setCurrentImageIndex(idx);
    fileInputRef.current?.click();
  };

  // Tambah image baru
  const handleAddImage = () => {
    setCurrentImageIndex(images.length);
    fileInputRef.current?.click();
  };

  // File picker
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const tempImages = [...images];
    if (currentImageIndex !== null && currentImageIndex < images.length) {
      tempImages[currentImageIndex] = file; // update existing
    } else {
      tempImages.push(file); // add new
    }
    setImages(tempImages);
    setCurrentImageIndex(null);
  };

  // Upload image ke Cloudinary
const uploadImageToCloudinary = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "ukk_gua_kelas");
  const response = await axios.post(
      "https://api.cloudinary.com/v1_1/dz1ztoqdf/image/upload",
    formData
  );
  return response.data.secure_url;
};


  // Save product ke API
  const handleSaveProduct = async () => {
    try {
      // 1. Upload semua images ke Cloudinary
      const uploadedImages: string[] = [];
      for (const file of images) {
        const url = await uploadImageToCloudinary(file);
        uploadedImages.push(url);
      }

      // 2. Ambil category_id dari index
      const categoryIndex = categories.findIndex((cat) => cat === category);
      if (categoryIndex === -1) return alert("Pilih kategori dulu!");
      const category_id = categoryIndex + 1;

      // 3. Prepare payload
      const payload = {
        product: {
          name: title,
          description,
          is_available: isAvailable,
          category_id,
        },
        prices: {
          normal_price: price,
          next_day: useNextDay ? nextDayPrice : 0,
          is_normal: true,
        },
        sub_detail_product: subDetail,
        product_image: uploadedImages,
      };

      // 4. Kirim ke API
      const res = await axios.post(
        "http://localhost:8000/api/admin/products/add",
        payload
      );

      console.log(res.data);
      alert("Product berhasil ditambahkan!");

      // Reset form
      setCategory("");
      setTitle("");
      setDescription("");
      setPrice(0);
      setNextDayPrice(0);
      setUseNextDay(true);
      setIsAvailable(true);
      setSubDetail([]);
      setImages([]);
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan product!");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        {/* Back */}
        <button
          className="flex items-center gap-2 mb-6 text-sm text-blue-300 hover:underline"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-5rem)]">
          {/* LEFT: IMAGE + SAVE */}
          <div className="flex flex-col gap-4 flex-1">
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-full h-32">
                  <img
                    src={URL.createObjectURL(img)}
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
              onClick={handleSaveProduct}
              className="mt-4 w-full py-3 bg-green-600 rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Save Product
            </button>
          </div>

          {/* RIGHT: INPUT FORM */}
          <div className="flex-1 flex flex-col gap-4">
            {/* form fields sama seperti sebelumnya */}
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
