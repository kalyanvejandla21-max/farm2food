import { useState, useEffect } from 'react';
import {
    Plus,
    Package,
    ShoppingCart,
    ArrowUpRight,
    Search,
    MoreVertical,
    CheckCircle2,
    Clock,
    LayoutDashboard,
    BarChart3
} from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { orderAPI, productAPI } from '../../services/api';

const FARMER_MENU = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'My Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'stats', label: 'Statistics', icon: BarChart3 }
];

const FarmerDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState({ totalSales: 0, activeOrders: 0, productsCount: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFarmerData = async () => {
            try {
                const [ordersRes, productsRes] = await Promise.all([
                    orderAPI.getFarmerOrders(),
                    productAPI.getAll()
                ]);

                if (ordersRes.data.success) {
                    const farmerOrders = ordersRes.data.data;
                    setOrders(farmerOrders);

                    const totalSales = farmerOrders
                        .filter(o => o.status === 'Delivered')
                        .reduce((acc, o) => acc + o.totalPrice, 0);

                    setStats({
                        totalSales,
                        activeOrders: farmerOrders.filter(o => o.status !== 'Delivered').length,
                        productsCount: productsRes.data.count || 0
                    });
                }
            } catch (error) {
                console.error('Error fetching farmer data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFarmerData();
    }, []);

    return (
        <div className="flex bg-neutral-50 min-h-screen">
            <Sidebar items={FARMER_MENU} active="dashboard" />

            <main className="flex-1 p-8 overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900">Farmer Dashboard</h1>
                        <p className="text-neutral-500 mt-1">Manage your harvest and track retail sales</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="secondary" className="rounded-xl">
                            <Search className="w-4 h-4 mr-2" />
                            Search
                        </Button>
                        <Button variant="primary" className="rounded-xl">
                            <Plus className="w-4 h-4 mr-2" />
                            Add New Product
                        </Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    <Card className="flex items-center justify-between p-6">
                        <div>
                            <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Sales</p>
                            <h3 className="text-2xl font-bold text-neutral-900">₹{stats.totalSales}</h3>
                            <p className="text-xs text-blue-600 font-bold mt-2 flex items-center">
                                <ArrowUpRight className="w-3 h-3 mr-1" />
                                Real-time
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                            <BarChart3 className="w-6 h-6" />
                        </div>
                    </Card>

                    <Card className="flex items-center justify-between p-6">
                        <div>
                            <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-1">Active Orders</p>
                            <h3 className="text-2xl font-bold text-neutral-900">{stats.activeOrders}</h3>
                            <p className="text-xs text-neutral-500 font-medium mt-2">Pending fulfillment</p>
                        </div>
                        <div className="w-12 h-12 bg-accent-50 rounded-2xl flex items-center justify-center text-accent-600">
                            <ShoppingCart className="w-6 h-6" />
                        </div>
                    </Card>

                    <Card className="flex items-center justify-between p-6">
                        <div>
                            <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-1">My Products</p>
                            <h3 className="text-2xl font-bold text-neutral-900">{stats.productsCount}</h3>
                            <p className="text-xs text-blue-600 font-bold mt-2">Currently listed</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                            <Package className="w-6 h-6" />
                        </div>
                    </Card>
                </div>

                {/* Recent Orders Table */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Card className="lg:col-span-2 p-0">
                        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-neutral-900">Recent Customer Orders</h3>
                            <Button variant="ghost" size="sm" className="text-primary-600 font-bold">View All</Button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-neutral-50/50 text-neutral-400 text-[10px] font-bold uppercase tracking-wider">
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Product</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-50">
                                    {loading ? (
                                        <tr><td colSpan="4" className="px-6 py-4 text-center">Loading...</td></tr>
                                    ) : orders.length > 0 ? (
                                        orders.map(order => (
                                            <tr key={order._id} className="hover:bg-neutral-50/50 transition-all cursor-pointer">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-bold uppercase">
                                                            {order.consumer?.name?.charAt(0) || 'C'}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-neutral-900">{order.consumer?.name || 'Customer'}</p>
                                                            <p className="text-xs text-neutral-500">ID: #{order._id.slice(-6)}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-medium text-neutral-700">
                                                        {order.products.map(p => p.product?.name).join(', ')}
                                                    </p>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge variant={order.status === 'Delivered' ? 'success' : 'warning'}>{order.status}</Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <p className="text-sm font-bold text-neutral-900">₹{order.totalPrice}</p>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="4" className="px-6 py-4 text-center">No orders yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Low Stock Alerts */}
                    <Card className="p-0">
                        <div className="p-6 border-b border-neutral-100">
                            <h3 className="text-lg font-bold text-neutral-900">Inventory Alerts</h3>
                        </div>
                        <div className="p-4 space-y-4">
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-red-50/50 border border-red-100">
                                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                                    <Package className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-neutral-900 leading-tight">Spinach</p>
                                    <p className="text-xs text-red-600 font-medium">Critical: 2 bunches left</p>
                                </div>
                                <MoreVertical className="ml-auto w-4 h-4 text-neutral-400" />
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-yellow-50/50 border border-yellow-100">
                                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
                                    <Package className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-neutral-900 leading-tight">Honey Apples</p>
                                    <p className="text-xs text-yellow-600 font-medium">Low: 12kg left</p>
                                </div>
                                <MoreVertical className="ml-auto w-4 h-4 text-neutral-400" />
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default FarmerDashboard;
