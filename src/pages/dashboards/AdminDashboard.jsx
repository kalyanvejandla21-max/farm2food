import React, { useState, useEffect } from 'react';
import {
    BarChart3,
    Users,
    ShoppingBag,
    Truck,
    TrendingUp,
    AlertCircle,
    MoreHorizontal,
    LayoutDashboard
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
    const [stats, setStats] = useState({
        users: { total: 0, farmers: 0, consumers: 0, transport: 0 },
        products: 0,
        orders: 0,
        revenue: 0
    });
    const [loading, setLoading] = useState(true);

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
            <Sidebar items={ADMIN_MENU} active="overview" />

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900">Admin Central</h1>
                        <p className="text-neutral-500 mt-1">Platform-wide analytics and control panel</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="secondary">Download PDF</Button>
                        <Button variant="primary">Generate Report</Button>
                    </div>
                </div>

                {/* High-level Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {loading ? (
                        <div className="col-span-full text-center py-4">Loading stats...</div>
                    ) : (
                        [
                            { label: 'Total Revenue', value: `₹${stats.revenue}`, icon: TrendingUp, color: 'primary' },
                            { label: 'Active Farmers', value: stats.users.farmers, icon: Users, color: 'accent' },
                            { label: 'Orders Today', value: stats.orders, icon: ShoppingBag, color: 'success' },
                            { label: 'Platform Products', value: stats.products, icon: Truck, color: 'blue' }
                        ].map((stat, i) => {
                            const colors = {
                                primary: 'bg-primary-50 text-primary-600',
                                accent: 'bg-accent-50 text-accent-600',
                                success: 'bg-blue-50 text-blue-600',
                                blue: 'bg-blue-50 text-blue-600'
                            };

                            return (
                                <Card key={stat.label} className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-2xl ${colors[stat.color]}`}>
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                        <Badge variant="outline">+14%</Badge>
                                    </div>
                                    <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-neutral-900">{stat.value}</h3>
                                </Card>
                            );
                        })
                    )}
                </div>

                {/* Charts Section Placeholder */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                    <Card className="p-6 min-h-[300px] flex flex-col justify-center items-center text-center">
                        <BarChart3 className="w-16 h-16 text-neutral-100 mb-4" />
                        <h3 className="text-lg font-bold text-neutral-900">Revenue Growth</h3>
                        <p className="text-neutral-500 text-sm">Interactive chart visualization would be here</p>
                    </Card>

                    <Card className="p-0 overflow-hidden">
                        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-neutral-900">Critical Alerts</h3>
                            <Badge variant="danger">2 New</Badge>
                        </div>
                        <div className="p-4 space-y-3">
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-red-50/50 border border-red-100">
                                <AlertCircle className="w-5 h-5 text-red-600" />
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-neutral-900">Transport Delay: Mumbai Hub</p>
                                    <p className="text-xs text-red-600">Weather conditions affecting 12 deliveries</p>
                                </div>
                                <Button variant="ghost" size="sm" className="p-1 px-2 text-red-600 font-bold h-auto bg-red-100/50">Resolve</Button>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-yellow-50/50 border border-yellow-100">
                                <AlertCircle className="w-5 h-5 text-yellow-600" />
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-neutral-900">Verification Pending: 5 Farmers</p>
                                    <p className="text-xs text-yellow-600">Awaiting document upload</p>
                                </div>
                                <Button variant="ghost" size="sm" className="p-1 px-2 text-yellow-600 font-bold h-auto bg-yellow-100/50">Review</Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
