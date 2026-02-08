import MyOrdersCard from "../../components/dashboard/my-orders/MyOrdersCard";
import productImage from "../../assets/productImage.jpg";

const orders = [
    {
        id: "ORD-001",
        name: "Aviator Sunglasses",
        date: "Feb 25, 2026",
        status: "Shipped",
        image: productImage,
    },
    {
        id: "ORD-002",
        name: "Round Glasses",
        date: "Feb 25, 2026",
        status: "Processing",
        image: productImage
    },
    {
        id: "ORD-003",
        name: "Wayfarer Glasses",
        date: "Feb 25, 2026",
        status: "Delivered",
        image: productImage
    },
];

const MyOrders = () => {
    return (
        <div className="space-y-6">
            {/* ---------- Heading ---------- */}
            <h1 className="text-2xl font-semibold text-gray-800">My Orders</h1>

            {/* ---------- Orders Grid ---------- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl">
                {orders.map((order) => (
                    <MyOrdersCard key={order.id} order={order} />
                ))}
            </div>
        </div>
    );
};

export default MyOrders;
