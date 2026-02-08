import { Outlet } from "react-router-dom";

// placeholder components (we’ll implement later)
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardNav from "../components/dashboard/DashboardNav";

const DashboardLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* ---------- Sidebar Navigation ---------- */}
            <aside className="w-64 bg-white hidden lg:block">
                <DashboardNav></DashboardNav>
            </aside>
            {/* ---------- Main Content Area ---------- */}
            <div className="flex-1 flex flex-col">
                {/* ---------- Header ---------- */}
                <header className="bg-white flex items-center">
                    <DashboardHeader />
                </header>

                {/* ---------- Page Content ---------- */}
                <main className="flex-1 p-6 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
