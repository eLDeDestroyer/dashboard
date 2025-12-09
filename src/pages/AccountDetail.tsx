import React, { useState, useEffect } from "react";
import { ArrowLeft, Trash2, User, Phone, CreditCard } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import { useParams } from "react-router-dom";

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-2xl bg-[#1B1F3B] shadow border border-[#1d2639] ${className}`}>{children}</div>;
}

function CardContent({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`p-0 ${className}`}>{children}</div>;
}

function getInitial(name: string) {
  return name?.charAt(0)?.toUpperCase();
}

const statusColor: Record<string, string> = {
  "Dibayar": "bg-green-500",
  "Belum Dibayar": "bg-red-500",
  "DP": "bg-yellow-500",
  "Terlambat": "bg-orange-500",
};

export default function AccountDetail() {
  const [account, setAccount] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const {id} = useParams() 

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8000/api/admin/accounts/${id}`);
        console.log(res.data.data)
        setAccount(res.data.data || null); 
      } catch (err) {
        console.error("Error fetching account:", err);
        alert("Gagal mengambil data akun");
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this account?")) return;

    try {
      // Panggil API delete
      await axios.delete(`http://localhost:8000/api/admin/accounts/delete/${id}`);
      
      alert("Account deleted successfully!");
      // Redirect kembali ke halaman list account
      window.location.href = "/account"; // ganti sesuai route list account
    } catch (err) {
      console.error("Failed to delete account:", err);
      alert("Gagal menghapus akun");
    }
  };

  if (loading) return <div className="p-6 text-white">Loading...</div>;
  if (!account) return <div className="p-6 text-white">Account not found</div>;

  const { username, name, phone, total_checkout, checkout } = account;

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        {/* BACK BUTTON */}
        <button
          className="flex items-center gap-2 mb-6 text-sm text-blue-300 hover:underline"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={16} /> Back
        </button>

        {/* USER INFO */}
        <Card className="mb-6 p-6 flex flex-col lg:flex-row gap-6 items-center">
          <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-3xl font-bold shadow-md">
            {getInitial(username)}
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 text-white text-lg">
            <p className="flex items-center gap-2">
              <User size={18} /> <span className="font-semibold">Username:</span> {username}
            </p>
            <p className="flex items-center gap-2">
              <User size={18} /> <span className="font-semibold">Name:</span> {name}
            </p>
            <p className="flex items-center gap-2">
              <Phone size={18} /> <span className="font-semibold">Phone:</span>{" "}
              <a href={`tel:${phone}`} className="text-blue-300 hover:underline">{phone}</a>
            </p>
            <p className="flex items-center gap-2">
              <CreditCard size={18} /> <span className="font-semibold">Total Checkout:</span> {total_checkout}
            </p>
          </div>

          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-white font-semibold mt-4 lg:mt-0"
          >
            <Trash2 size={16} /> Delete
          </button>
        </Card>

        {/* CHECKOUT LIST */}
        <Card>
          <CardContent>
            <div className="grid grid-cols-4 font-semibold px-4 py-4 border-b border-[#1d2639] text-blue-300 text-lg">
              <p>Order ID</p>
              <p>Total Price</p>
              <p>Status</p>
              <p>Action</p>
            </div>

            <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
              {checkout?.map((item: any) => (
                <div
                  key={item.id}
                  className="grid grid-cols-4 items-center px-4 py-4 border-b border-[#1d2639] hover:bg-[#111a32] transition text-lg"
                >
                  <p className="flex items-center gap-2"><CreditCard size={16} /> {item.order_id}</p>
                  <p className="font-bold">{item.total_price?.toLocaleString("id-ID")}</p>
                  <p>
                    <span className={`px-2 py-1 rounded ${statusColor[item.status] || "bg-gray-500"} text-white text-sm`}>
                      {item.status}
                    </span>
                  </p>
                  <div className="flex gap-2">
                    <button className="px-2 py-1 text-[14px] bg-blue-600 rounded-md hover:bg-blue-700 transition" onClick={() => window.location.href=`/order/${item.id}`}>
                      Detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
