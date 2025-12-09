const accountDetail = {
  id: 1,
  username: "username",
  name: "assa",
  phone: "12121",
  total_checkout: 12,
  checkout: [
    { id: 1, order_id: "ORD-1212", total_price: 50000, status: "Dibayar" },
    { id: 2, order_id: "ORD-1213", total_price: 75000, status: "Belum Dibayar" },
    { id: 3, order_id: "ORD-1214", total_price: 120000, status: "DP" },
    { id: 4, order_id: "ORD-1215", total_price: 90000, status: "Terlambat" },
  ],
};

const statusColor = {
  "Dibayar": "bg-green-500",
  "Belum Dibayar": "bg-red-500",
  "DP": "bg-yellow-500",
  "Terlambat": "bg-orange-500",
};

export {accountDetail, statusColor}