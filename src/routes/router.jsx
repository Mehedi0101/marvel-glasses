import { createBrowserRouter, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardOverview from "../pages/dashboard/DashboardOverview";
import MyOrders from "../pages/dashboard/MyOrders";

// layouts


// dashboard pages
// import DashboardOverview from "../pages/dashboard/DashboardOverview";
// import MyOrders from "../pages/dashboard/MyOrders";
// import Settings from "../pages/dashboard/Settings";

const router = createBrowserRouter([
    {
        // ---------- dashboard layout ----------
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
            {
                // ---------- redirect /dashboard → /dashboard/overview ----------
                index: true,
                element: <Navigate to="/dashboard/overview" replace />
            },
            {
                // ---------- dashboard overview ----------
                path: "overview",
                Component: DashboardOverview,
            },
            {
                // ---------- my orders ----------
                path: "my-orders",
                Component: MyOrders,
            },
            // {
            //     path: "my-orders/:id",
            //     Component: OrderDetails,
            // },
            // {
            //     // ---------- settings ----------
            //     path: "settings",
            //     Component: Settings,
            // },
        ],
    }
]);

export default router;