import { Bell } from "lucide-react";

const DashboardHeader = ({ userName = "John Doe" }) => {
    return (
        <div className="w-full flex items-center justify-between bg-white shadow-sm p-6">

            {/* ---------- Left Section: Heading + Paragraph ---------- */}
            <div className="flex flex-col">
                <h1 className="text-2xl font-semibold text-gray-800">
                    Marvell Glass Dashboard
                </h1>
                <p className="text-gray-500 text-sm md:text-base mt-1">
                    Manage your orders, installations, and account details in one place.
                </p>
            </div>

            {/* ---------- Right Section: Notification + Avatar ---------- */}
            <div className="flex items-center gap-4">
                {/* Notification Icon */}
                <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
                    <Bell className="text-gray-600" size={20} />
                    {/* Notification badge */}
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>

                {/* User Avatar */}
                <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                    {/* If user image exists, replace below with <img src={user.avatar} /> */}
                    <span className="w-full h-full text-center text-gray-600 flex items-center justify-center">
                        JD
                    </span>
                </div>
            </div>
        </div>
    );
};

export default DashboardHeader;
