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

const Sidebar = ({ active = 'dashboard', items = [], onLogout, onItemClick, brand = "F" }) => {
    const navigate = useNavigate();

    return (
        <aside className="fixed left-0 top-0 h-full w-24 lg:w-72 bg-white border-r border-neutral-100 z-50">
            {/* Brand */}
            <div className="p-8 mb-10">
                <Link to="/" className="flex items-center gap-3 cursor-pointer">
                    <div className="w-10 h-10 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary-200">
                        {brand}
                    </div>
                    <span className="text-xl font-black text-neutral-900 hidden lg:block tracking-tighter">Farm2Food</span>
                </Link>
            </div>

            {/* Nav Items */}
            <nav className="px-4 space-y-2 flex-1">
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => onItemClick ? onItemClick(item.id) : null}
                            className={clsx(
                                "w-full flex items-center gap-4 px-6 py-4 rounded-3xl transition-all duration-200 group",
                                isActive
                                    ? "bg-primary-600 text-white shadow-xl shadow-primary-200"
                                    : "text-neutral-400 hover:bg-neutral-50 hover:text-neutral-600"
                            )}
                        >
                            <Icon className={clsx(
                                "w-6 h-6 flex-shrink-0",
                                isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-600"
                            )} />
                            <span className="font-bold hidden lg:block">{item.label}</span>
                            {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white hidden lg:block"></div>}
                        </button>
                    );
                })}
            </nav>

            {/* Profile & Logout (Simplified for now or can keep the bottom section) */}
            <div className="mt-auto px-4 pb-8 space-y-4">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-4 px-6 py-4 text-rose-500 hover:bg-rose-50 rounded-3xl transition-all font-bold group"
                >
                    <LogOut className="w-6 h-6 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="hidden lg:block">Log Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
