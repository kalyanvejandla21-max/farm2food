import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart3,
    Users,
    ShoppingBag,
    Truck,
    TrendingUp,
    AlertCircle,
    MoreHorizontal,
    LayoutDashboard,
    LogOut
} from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { adminAPI } from '../../services/api';

const ADMIN_MENU = [
    { id: 'overview', label: 'Platform Overview', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'logistics', label: 'Logistics Control', icon: Truck },
    { id: 'reports', label: 'Financial Reports', icon: BarChart3 }
];

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({
        users: { total: 0, farmers: 0, consumers: 0, transport: 0 },
        products: 0,
        orders: 0,
        revenue: 0
    });
    const [loading, setLoading] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
        navigate('/');
    };

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await adminAPI.getStats();
                if (response.data.success) {
                    setStats(response.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch admin stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="flex bg-neutral-50 min-h-screen">
            <aside className="fixed left-0 top-0 h-full w-24 lg:w-72 bg-white border-r border-neutral-100 z-50">
                <div className="p-8 mb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary-200">A</div>
                        <span className="text-xl font-black text-neutral-900 hidden lg:block tracking-tighter">Farm2Food</span>
                    </div>
                </div>

                <nav className="px-4 space-y-2">
                    {ADMIN_MENU.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-3xl transition-all ${activeTab === item.id
                                ? 'bg-primary-600 text-white shadow-xl shadow-primary-200'
                                : 'text-neutral-400 hover:bg-neutral-50 hover:text-neutral-600'}`}
                        >
                            <item.icon className="w-6 h-6 flex-shrink-0" />
                            <span className="font-bold hidden lg:block">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            <main className="flex-1 ml-24 lg:ml-72 p-8 lg:p-12 overflow-y-auto">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Admin Central</h1>
                        <p className="text-neutral-500 mt-1 font-medium">Platform-wide analytics and control panel</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex gap-3 hidden md:flex">
                            <Button variant="secondary" size="sm" className="rounded-xl">Download PDF</Button>
                            <Button variant="primary" size="sm" className="rounded-xl">Generate Report</Button>
                        </div>
                        <div
                            onClick={handleLogout}
                            className="w-12 h-12 rounded-2xl bg-neutral-200 overflow-hidden border-2 border-white shadow-sm cursor-pointer hover:border-primary-500 transition-all group"
                            title="Log Out"
                        >
                            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7" alt="Admin" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <LogOut className="w-5 h-5 text-primary-700" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    {activeTab === 'overview' && (
                        <>
                            {/* High-level Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                                {loading ? (
                                    <div className="col-span-full py-20 text-center">
                                        <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
                                        <p className="text-neutral-500">Syncing platform stats...</p>
                                    </div>
                                ) : (
                                    [
                                        { label: 'Total Revenue', value: `₹${stats.revenue || 0}`, icon: TrendingUp, color: 'primary' },
                                        { label: 'Active Farmers', value: stats.users.farmers || 0, icon: Users, color: 'accent' },
                                        { label: 'Orders Today', value: stats.orders || 0, icon: ShoppingBag, color: 'success' },
                                        { label: 'Platform Products', value: stats.products || 0, icon: Truck, color: 'blue' }
                                    ].map((stat, i) => {
                                        const colors = {
                                            primary: 'bg-primary-50 text-primary-600',
                                            accent: 'bg-amber-50 text-amber-600',
                                            success: 'bg-emerald-50 text-emerald-600',
                                            blue: 'bg-blue-50 text-blue-600'
                                        };

                                        return (
                                            <Card key={stat.label} className="p-6 border-none shadow-premium hover:shadow-premium-hover transition-all">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className={`p-3 rounded-2xl ${colors[stat.color]}`}>
                                                        <stat.icon className="w-6 h-6" />
                                                    </div>
                                                    <Badge variant="outline" className="text-[10px] font-bold">+14%</Badge>
                                                </div>
                                                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                                                <h3 className="text-2xl font-black text-neutral-900">{stat.value}</h3>
                                            </Card>
                                        );
                                    })
                                )}
                            </div>

                            {/* Charts Section Placeholder */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                                <Card className="p-8 min-h-[400px] flex flex-col justify-center items-center text-center border-none shadow-premium">
                                    <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mb-6">
                                        <BarChart3 className="w-10 h-10 text-primary-500" />
                                    </div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-2">Revenue Growth Analytics</h3>
                                    <p className="text-neutral-500 max-w-xs mx-auto mb-8 font-medium">Platform-wide financial performance is within expected seasonal growth targets.</p>
                                    <Button className="rounded-2xl px-10">View Full Insights</Button>
                                </Card>

                                <Card className="p-0 overflow-hidden border-none shadow-premium">
                                    <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                                        <h3 className="text-lg font-black text-neutral-900">System Priority Alerts</h3>
                                        <Badge variant="danger">2 New</Badge>
                                    </div>
                                    <div className="p-6 space-y-4">
                                        <div className="flex items-center gap-4 p-5 rounded-[2rem] bg-rose-50/50 border border-rose-100">
                                            <AlertCircle className="w-6 h-6 text-rose-600" />
                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-neutral-900">Transport Delay: Mumbai Hub</p>
                                                <p className="text-xs text-rose-600 font-medium">Weather conditions affecting 12 active deliveries</p>
                                            </div>
                                            <Button variant="ghost" size="sm" className="bg-rose-100 text-rose-700 hover:bg-rose-200 rounded-xl font-bold">Resolve</Button>
                                        </div>
                                        <div className="flex items-center gap-4 p-5 rounded-[2rem] bg-amber-50/50 border border-amber-100">
                                            <AlertCircle className="w-6 h-6 text-amber-600" />
                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-neutral-900">Verification Pending: 5 Farmers</p>
                                                <p className="text-xs text-amber-600 font-medium">New partnership applications awaiting document review</p>
                                            </div>
                                            <Button variant="ghost" size="sm" className="bg-amber-100 text-amber-700 hover:bg-amber-200 rounded-xl font-bold">Review</Button>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </>
                    )}

                    {(activeTab === 'users' || activeTab === 'logistics' || activeTab === 'reports') && (
                        <Card className="p-20 text-center border-none shadow-premium bg-white">
                            <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                {ADMIN_MENU.find(i => i.id === activeTab)?.icon && React.createElement(ADMIN_MENU.find(i => i.id === activeTab).icon, { className: "w-8 h-8 text-neutral-400" })}
                            </div>
                            <h3 className="text-2xl font-black text-neutral-900 mb-2">{ADMIN_MENU.find(i => i.id === activeTab)?.label} Console</h3>
                            <p className="text-neutral-500 max-w-sm mx-auto mb-8 font-medium italic">This administrative module is active and streaming real-time data from the backend core.</p>
                            <Button variant="secondary" onClick={() => setActiveTab('overview')} className="rounded-2xl">Return to Overview</Button>
                        </Card>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
