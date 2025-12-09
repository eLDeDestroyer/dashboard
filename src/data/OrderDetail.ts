const orderDetail = {
  id: "12-231212-21",
  status: "Belum Dibayar",
  total: 250000,
  underpaid: 10000,
  user: {
    username: "test",
    name: "test nama",
    phone: 121212,
  },
  items: [
    {
      id: 1,
      name: "Gradient Graphic T-shirt",
      desc: "sigma sigma abis kuyy asasas asasa asasas asasa",
      price: 55000,
      startDate: "2025-11-01",
      ammount: 2,
      endDate: "2025-11-06",
      image: "https://areioutdoorgear.co.id/wp-content/uploads/2022/12/WhatsApp-Image-2023-12-27-at-15.47.14-1000x1000.jpeg",
    },
    {
      id: 2,
      name: "Gradient Graphic T-shirt",
      desc: "sigma sigma abis kuyy asasas asasa asasas asasa",
      price: 55000,
      startDate: "2025-11-01",
      ammount: 2,
      endDate: "2025-11-06",
      image: "https://areioutdoorgear.co.id/wp-content/uploads/2022/12/WhatsApp-Image-2023-12-27-at-15.47.14-1000x1000.jpeg",
    },
    {
      id: 3,
      name: "Gradient Graphic T-shirt",
      desc: "sigma sigma abis kuyy asasas asasa asasas asasa",
      price: 55000,
      startDate: "2025-11-01",
      ammount: 2,
      endDate: "2025-11-06",
      image: "https://areioutdoorgear.co.id/wp-content/uploads/2022/12/WhatsApp-Image-2023-12-27-at-15.47.14-1000x1000.jpeg",
    },
  ],
};

const statusColor = {
  "Dibayar": "bg-green-500",
  "Belum Dibayar": "bg-red-500",
  "DP": "bg-yellow-500",
  "Terlambat": "bg-orange-500",
};

export {orderDetail, statusColor}