import React from "react";

const MyCartCard = ({ order }) => {
  // ---------- Badge color based on status ----------
  const getBadgeColor = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-600";
      case "processing":
        return "bg-yellow-100 text-yellow-600";
      case "shipped":
        return "bg-blue-100 text-blue-600";
      case "cancelled":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden flex flex-col">
      {/* ---------- Top Section (Image + Info + Badge) ---------- */}
      <div className="flex p-4 gap-4 items-start">
        {/* Image */}
        <div className="w-1/4 h-32 md:h-40 shrink-0 rounded-lg overflow-hidden">
          <img
            src={order.image}
            alt={order.name}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col justify-start gap-1">
          <h2 className="text-lg font-bold text-gray-800">{order.id}</h2>
          <p className="text-gray-600 font-semibold mt-4">{order.name}</p>
          <p className="text-gray-500 text-sm mt-3">Order Date: {order.date}</p>
        </div>

        {/* Status Badge */}
        <div
          className={`self-start px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(
            order.status
          )}`}
        >
          {order.status}
        </div>
      </div>

      {/* ---------- Bottom Section (Button) ---------- */}
      <div className="mt-auto p-4">
        <button className="w-full py-3 rounded-lg bg-primary-dark text-white hover:bg-primary-light transition">
          View Order
        </button>
      </div>
    </div>
  );
};

export default MyCartCard;