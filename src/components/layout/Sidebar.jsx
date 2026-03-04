import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    BarChart3,
    Package,
    ShoppingCart,
    Truck,
    Settings,
    User,
    LogOut,
    ChevronLeft,
    LayoutDashboard
} from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar = ({ active = 'dashboard', items = [], onLogout }) => {
    const navigate = useNavigate();

    return (
        <div className="w-64 h-screen sticky top-0 bg-white border-r border-neutral-100 flex flex-col p-4">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-2 px-2 mb-10 cursor-pointer">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">F</div>
                <span className="text-lg font-bold text-neutral-900 tracking-tight">Farm2Food</span>
            </Link>

            {/* Nav Items */}
            <nav className="flex-1 space-y-1">
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;

                    return (
                        <button
                            key={item.id}
                            className={clsx(
                                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-sm font-semibold",
                                isActive
                                    ? "bg-primary-50 text-primary-600"
                                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                            )}
                        >
                            <Icon className={clsx(
                                "w-5 h-5",
                                isActive ? "text-primary-600" : "text-neutral-400 group-hover:text-neutral-900"
                            )} />
                            {item.label}
                            {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600"></div>}
                        </button>
                    );
                })}
            </nav>

            {/* Profile & Logout */}
            <div className="mt-auto space-y-4 pt-4 border-t border-neutral-100">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-neutral-500 hover:text-neutral-900 transition-colors text-sm font-semibold">
                    <Settings className="w-5 h-5 text-neutral-400" />
                    Settings
                </button>
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 text-red-500 hover:bg-red-50 rounded-xl transition-all text-sm font-semibold"
                >
                    <LogOut className="w-5 h-5" />
                    Log Out
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
