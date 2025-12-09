import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Phone, CreditCard, Calendar, Package } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

// Warna status
const statusColor = {
  "Dibayar": "bg-green-500/20 text-green-400 border border-green-500/40",
  "Belum Dibayar": "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40",
  "DP": "bg-blue-500/20 text-blue-400 border border-blue-500/40",
  "Terlambat": "bg-red-500/20 text-red-400 border border-red-500/40",
  "Dikembalikan": "bg-purple-500/20 text-purple-400 border border-purple-500/40",
};

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:8000/api/admin/orders/${id}`);
      setOrder(res.data.data); // Sesuaikan dengan struktur API
      setStatus(res.data.status);
    } catch (error) {
      console.log(error);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSwitch = () => {
    if (!window.confirm("pastikan consumer sudah membayar uang kekurangan termasuk uang denda")) return;

      try {
        setLoading(true);
         axios.patch(`http://localhost:8000/api/admin/orders/switch/${id}`);
        alert("Status berhasil diubah menjadi 'Dikembalikan'");
        fetchOrder(); 
      } catch (err) {
        console.error(err);
        alert("Gagal mengubah status order!");
      } finally {
        setLoading(false);
      }
  }
      

  useEffect(() => {
    fetchOrder();
  }, [id]);

  if (loading) return <div className="p-6 text-white">Loading...</div>;
  if (!order) return <div className="p-6 text-white">Order not found.</div>;

  const { user, items, total, underpaid } = order;

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        {/* BACK */}
        <button
          className="flex items-center gap-2 mb-6 text-sm text-blue-300 hover:underline"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="p-6 rounded-2xl bg-[#1B1F3B] shadow border border-[#1d2639] space-y-6">
          {/* USER & ORDER INFO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
            {/* USER */}
            <div className="flex flex-col gap-2">
              <p className="flex items-center gap-2"><User size={16} /> <span className="font-semibold">Username:</span> {user.username}</p>
              <p className="flex items-center gap-2"><User size={16} /> <span className="font-semibold">Name:</span> {user.name}</p>
              <p className="flex items-center gap-2"><Phone size={16} /> <span className="font-semibold">Phone:</span> <a href={`tel:${user.phone}`} className="text-blue-300 hover:underline">{user.phone}</a></p>
            </div>

            {/* ORDER */}
            <div className="flex flex-col gap-2">
              <p className="flex items-center gap-2">
                <span className="font-semibold">Order ID:</span> {order.id}
              </p>
              {/* STATUS */}
              <div className="flex items-center gap-2">
                <span className="font-semibold">Status:</span>
                
                {/* Status text */}
                <span
                  className={`px-2 py-1 rounded text-sm ${statusColor[status] || "bg-gray-500 text-white"}`}
                >
                  {order.status}
                </span>

                {/* Tombol switch Dikembalikan */}
                <button
                  type="button"
                  onClick={handleSwitch}
                  className={`ml-2 px-3 py-1 rounded text-sm font-semibold transition
                    ${order.status === "Dikembalikan"
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-purple-600 hover:bg-purple-700"}
                  `}
                >
                  Switch to Dikembalikan
                </button>
              </div>
              <p className="flex items-center gap-2">
                <CreditCard size={16} /> <span className="font-semibold">Total:</span> {total.toLocaleString("id-ID", { style: "currency", currency: "IDR" })}
              </p>

              {underpaid > 0 && (
                <p className="flex items-center gap-2 text-yellow-400">
                  <CreditCard size={16} /> <span className="font-semibold">Underpaid:</span> {underpaid.toLocaleString("id-ID", { style: "currency", currency: "IDR" })}
                </p>
              )}
            </div>
          </div>

          {/* ITEMS */}
          <div className="grid grid-cols-1 gap-4 mt-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-2 rounded-lg bg-[#111a32] border border-[#1d2639] items-center justify-between"
              >
                <div className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col gap-1">
                    <h3 className="font-semibold text-white text-sm truncate">{item.name}</h3>
                    <p className="text-gray-300 text-xs truncate">{item.desc}</p>
                    <div className="flex items-center gap-4 text-white text-sm font-bold">
                      <span>{item.price.toLocaleString("id-ID")}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {item.startDate} - {item.endDate}</span>
                      <span className="flex items-center gap-1"><Package size={12} /> Qty: {item.ammount}</span>
                    </div>
                  </div>
                </div>

                {/* Action Detail */}
                <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-md text-white text-sm font-semibold mr-2" onClick={() => window.location.href=`/product/${item.id}`}>
                  Detail
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
