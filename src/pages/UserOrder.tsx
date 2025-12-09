import React, { useEffect, useState } from "react";
import { Search, Info } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

// Simple Component
function Card({ className = "", children }) {
  return (
    <div className={`rounded-2xl bg-[#1B1F3B] shadow border border-[#1d2639] ${className}`}>
      {children}
    </div>
  );
}

function CardContent({ className = "", children }) {
  return <div className={`p-0 ${className}`}>{children}</div>;
}

function Badge({ className = "", children }) {
  return (
    <span
      className={`
        px-2 py-[2px]
        text-[10px]
        font-semibold
        rounded-md
        whitespace-nowrap
        ${className}
      `}
    >
      {children}
    </span>
  );
}

function getInitial(name) {
  return name?.charAt(0)?.toUpperCase();
}

export default function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // Jangan kirim status jika All
      const statusParam = statusFilter !== "All" ? `&status=${statusFilter}` : "";
      const searchParam = search ? `&order_id=${search}` : "";
      const url = `http://localhost:8000/api/admin/orders?order_id=${searchParam}${statusParam}`;

      const res = await axios.get(url);
      setOrders(res.data.data || []); // Sesuaikan struktur API
    } catch (error) {
      console.log(error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch setiap kali filter/search berubah
  useEffect(() => {
    fetchOrders();
  }, [statusFilter, search]);

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Order List</h1>

        {/* FILTER & SEARCH */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">

          {/* Search */}
          <div className="flex items-center gap-2 bg-[#1B1F3B] border border-[#1d2639] px-3 py-2 rounded-lg w-full md:w-72">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search order id..."
              className="bg-transparent outline-none w-full text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filter */}
          <select
            className="bg-[#1B1F3B] border border-[#1d2639] px-3 py-2 rounded-lg text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Dibayar">Dibayar</option>
            <option value="Belum di bayar">Belum di bayar</option>
            <option value="DP">DP</option>
            <option value="Terlambat">Terlambat</option>
            <option value="Dikembalikan">Dikembalikan</option>
          </select>
        </div>

        {/* CARD */}
        <Card>
          <CardContent>
            {/* HEADER */}
            <div className="grid grid-cols-6 font-semibold px-4 py-4 border-b border-[#1d2639] text-blue-300 text-sm">
              <p>Profile</p>
              <p>Username</p>
              <p>Order ID</p>
              <p>Total</p>
              <p>Status</p>
              <p>Action</p>
            </div>

            {/* DATA WITH SCROLL */}
            <div className="max-h-[700px] overflow-y-auto custom-scroll custom-scrollbar">
              {loading ? (
                <div className="p-4 text-center text-gray-300">Loading...</div>
              ) : orders.length === 0 ? (
                <div className="p-4 text-center text-gray-300">No orders found.</div>
              ) : (
                orders.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-6 items-center px-4 py-4 border-b border-[#1d2639] hover:bg-[#111a32] transition text-sm"
                  >
                    {/* PROFILE */}
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold shadow-lg">
                      {getInitial(item.username)}
                    </div>

                    {/* NAME */}
                    <p>{item.username}</p>

                    {/* ORDER ID */}
                    <p>{item.order_id}</p>

                    {/* TOTAL */}
                    <p>Rp {item.total.toLocaleString("id-ID")}</p>

                    {/* STATUS */}
                    <Badge
                      className={`
                        w-[7.5rem] 
                        px-2 
                        py-1 
                        text-[13px] 
                        font-semibold 
                        rounded-md 
                        text-center
                        ${
                          item.status === "Dibayar"
                            ? "bg-green-500/20 text-green-400 border border-green-500/40"
                            : item.status === "Belum di bayar"
                            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40"
                            : item.status === "DP"
                            ? "bg-blue-500/20 text-blue-400 border border-blue-500/40"
                            : item.status === "Terlambat"
                            ? "bg-red-500/20 text-red-400 border border-red-500/40"
                            : item.status === "Dikembalikan"
                            ? "bg-purple-500/20 text-purple-400 border border-purple-500/40"
                            : "bg-gray-500/20 text-gray-300 border border-gray-500/40"
                        }
                      `}
                    >
                      {item.status}
                    </Badge>

                    {/* ACTION */}
                    <button
                      className="flex items-center gap-1 w-[5rem] px-2 py-1 text-[15px] bg-blue-600 rounded-md hover:bg-blue-700 transition whitespace-nowrap"
                      onClick={() => window.location.href = `/order/${item.id}`}
                    >
                      <Info size={12} /> Detail
                    </button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
