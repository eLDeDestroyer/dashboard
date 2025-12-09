import React, { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar.tsx";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import axios from "axios";

export default function Dashboard() {
  const [statistic, setStatistic] = useState([]);
  const [consumerOrder, setConsumerOrder] = useState([]);
  const [margin, setMargin] = useState([]);
  useEffect(() => {
    // Statistic chart
    axios
      .get("http://localhost:8000/api/admin/dashboard/statistic")
      .then((res) => setStatistic(res.data.data))
      .catch((err) => console.log(err));

    // Consumer Order
    axios
      .get("http://localhost:8000/api/admin/dashboard/consumer/consumerall")
      .then((res) => setConsumerOrder(res.data.data))
      .catch((err) => console.log(err));

    // Margin Chart
    axios
      .get("http://localhost:8000/api/admin/dashboard/margin")
      .then((res) => setMargin(res.data.data)) 
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0A1128] text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <div className="flex items-center mb-6 md:hidden">
          <Menu className="mr-4" />
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
        </div>

        {/* ===== STATISTIC CHART ===== */}
        <div className="bg-[#1B1F3B] rounded-2xl shadow p-5 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-blue-300">Statistic</h2>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={statistic}>
                <XAxis dataKey="date" stroke="#7ed6ff" tick={{ fontSize: 12 }} />
                <YAxis stroke="#7ed6ff" />
                <Tooltip
                  contentStyle={{
                    background: "#0A1128",
                    border: "1px solid #1f4068",
                    color: "white",
                  }}
                />
                <Line
                  type="linear"
                  dataKey="count"
                  stroke="#4da8da"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ===== LAYOUT FLEX ===== */}
        <div className="flex flex-col md:flex-row gap-6">

          {/* Consumer Order */}
          <div className="bg-[#1B1F3B] rounded-2xl shadow p-5 flex-1">
            <h2 className="text-xl font-semibold mb-3 text-blue-300">
              Consumer Orders
            </h2>

            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-600 text-blue-200">
                  <th className="p-2">Name</th>
                  <th className="p-2">Order ID</th>
                  <th className="p-2">Total Price</th>
                </tr>
              </thead>

              <tbody>
                {consumerOrder?.map((o, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-700 hover:bg-[#0A1128] transition leading-[2.2rem]"
                  >
                    <td className="p-2 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                        {o.name.charAt(0).toUpperCase()}
                      </div>
                      {o.name}
                    </td>
                    <td className="p-2">{o.order_id}</td>
                    <td className="p-2">Rp {o.total_price.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ===== MARGIN CHART ===== */}
          <div className="bg-[#1B1F3B] rounded-2xl shadow p-5 flex-1">
            <h2 className="text-xl font-semibold mb-3 text-blue-300">
              Margin (Pendapatan)
            </h2>

            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={margin}>
                  <XAxis dataKey="date" stroke="#7ed6ff" />
                  <YAxis stroke="#7ed6ff" />
                  <Tooltip
                    contentStyle={{
                      background: "#0A1128",
                      border: "1px solid #1f4068",
                      color: "white",
                    }}
                    formatter={(value) =>
                      `Rp ${value.toLocaleString("id-ID")}`
                    }
                  />
                  <Line
                    type="linear"
                    dataKey="paid"
                    stroke="#4da8da"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
