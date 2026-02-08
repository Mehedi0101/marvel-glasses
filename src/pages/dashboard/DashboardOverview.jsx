import { Package, Clock4, CircleCheckBig } from "lucide-react";

const DashboardOverview = () => {

    const stats = [
        {
            title: "Total Orders",
            value: 128,
            icon: <Package size={24} />, // increased icon size
            bg: "bg-blue-500/20 text-blue-500",
        },
        {
            title: "Active Orders",
            value: 32,
            icon: <Clock4 size={24} />,
            bg: "bg-yellow-500/20 text-yellow-500",
        },
        {
            title: "Completed Orders",
            value: 96,
            icon: <CircleCheckBig size={24} />,
            bg: "bg-green-500/20 text-green-500",
        },
    ];

    return (
        <div className="space-y-8"> {/* increased vertical spacing */}

            {/* ---------- Welcome Container ---------- */}
            <section className="rounded-xl p-8 text-white bg-linear-to-r from-primary-light to-primary-dark">
                <h2 className="text-3xl font-semibold mb-3"> {/* increased heading size */}
                    Welcome back!
                </h2>
                <p className="text-base md:text-lg text-white/90 max-w-2xl">
                    Quickly view your active orders, track installation progress, and manage your profile with ease.
                </p>
            </section>

            {/* ---------- Cards Container ---------- */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8"> {/* increased gap */}
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between" /* bigger card, more padding */
                    >
                        {/* Icon in square at top-left */}
                        <div className={`w-12 h-12 flex items-center justify-center rounded-lg ${stat.bg}`}> {/* bigger icon box */}
                            {stat.icon}
                        </div>

                        {/* Bottom section */}
                        <div className="flex justify-between items-end mt-6"> {/* slightly more margin */}
                            <span className="text-gray-600 text-base font-medium">{stat.title}</span> {/* increased font */}
                            <span className="text-2xl md:text-3xl font-bold text-gray-800">{stat.value}</span> {/* bigger number */}
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default DashboardOverview;