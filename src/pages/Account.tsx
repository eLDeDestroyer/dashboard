import React, { useState, useEffect } from "react";
import { Search, Info } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

// COMPONENTS
function Card({ className = "", children }) {
  return <div className={`rounded-2xl bg-[#1B1F3B] shadow border border-[#1d2639] ${className}`}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={`p-0 ${className}`}>{children}</div>;
}

function getInitial(name) {
  return name?.charAt(0)?.toUpperCase();
}

export default function Account() {
  const [search, setSearch] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH DATA DARI API
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:8000/api/admin/accounts");
        setAccounts(res.data.data || []); // sesuaikan struktur API
      } catch (err) {
        console.error("Error fetching accounts:", err);
        alert("Gagal mengambil data akun");
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  // FILTER BERDASARKAN SEARCH
  const filtered = accounts.filter((item) => {
    return (
      item.username?.toLowerCase().includes(search.toLowerCase()) ||
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.phone?.includes(search)
    );
  });

  if (loading) return <div className="p-6 text-white">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN PAGE */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Account List</h1>

        {/* SEARCH */}
        <div className="mb-6">
          <div className="flex items-center gap-2 bg-[#1B1F3B] border border-[#1d2639] px-3 py-2 rounded-lg w-full md:w-80">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search username ..."
              className="bg-transparent outline-none w-full text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* TABLE CARD */}
        <Card>
          <CardContent>
            {/* HEADER */}
            <div className="grid grid-cols-6 font-semibold px-4 py-4 border-b border-[#1d2639] text-blue-300 text-sm">
              <p>Profile</p>
              <p>Username</p>
              <p>Name</p>
              <p>Phone</p>
              <p>Total Checkout</p>
              <p>Action</p>
            </div>

            {/* LIST WITH SCROLL */}
            <div className="max-h-[700px] overflow-y-auto custom-scrollbar">
              {filtered.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-6 items-center px-4 py-4 border-b border-[#1d2639] hover:bg-[#111a32] transition text-sm"
                >
                  {/* PROFILE */}
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold shadow-md">
                    {getInitial(item.name)}
                  </div>

                  <p>{item.username}</p>
                  <p>{item.name}</p>
                  <p>{item.phone}</p>
                  <p className="pl-[3rem] font-bold">{item.total_checkout}</p>

                  {/* ACTION */}
                  <button
                    className="flex items-center gap-1 w-[5rem] px-2 py-1 text-[15px] bg-blue-600 rounded-md hover:bg-blue-700 transition whitespace-nowrap"
                    onClick={() => window.location.href=`/account/${item.id}`}
                  >
                    <Info size={12} /> Detail
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
