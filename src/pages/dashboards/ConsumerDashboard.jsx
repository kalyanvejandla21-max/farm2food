import { useState, useEffect } from 'react';
import {
    ShoppingBag,
    MapPin,
    Clock,
    CreditCard,
    Heart,
    ChevronRight,
    Package,
    Truck,
    LayoutDashboard
} from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { orderAPI } from '../../services/api';

const CONSUMER_MENU = [
    { id: 'dashboard', label: 'My Orders', icon: ShoppingBag },
    { id: 'tracking', label: 'Live Tracking', icon: MapPin },
    { id: 'favorites', label: 'Saved Farmers', icon: Heart },
    { id: 'wallet', label: 'Payments', icon: CreditCard }
];

const ConsumerDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await orderAPI.getMyOrders();
                if (response.data.success) {
                    setOrders(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching orders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    return (
        <div className="flex bg-neutral-50 min-h-screen">
            <Sidebar items={CONSUMER_MENU} active="dashboard" />

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900">My Orders</h1>
                        <p className="text-neutral-500 mt-1">Track your fresh farm deliveries</p>
                    </div>
                </div>

                {/* Order History */}
                <h3 className="text-xl font-bold text-neutral-900 mb-6 font-primary">Recent Shipments</h3>
                <div className="space-y-4">
                    {loading ? (
                        <p>Loading orders...</p>
                    ) : orders.length > 0 ? (
                        orders.map(order => (
                            <Card key={order._id} className="p-6">
                                <div className="flex flex-col md:flex-row justify-between gap-6">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex-shrink-0 flex items-center justify-center">
                                            <Package className="text-neutral-400" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <p className="font-bold text-neutral-900">
                                                    {order.products.map(p => p.product?.name).join(', ')}
                                                </p>
                                                <Badge variant={order.status === 'Delivered' ? 'success' : 'warning'}>
                                                    {order.status}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-neutral-500">Order ID: #{order._id.slice(-6)}</p>
                                            <p className="text-xs text-neutral-400 mt-2">
                                                Ordered on: {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-xs text-neutral-400 uppercase font-bold">Total Paid</p>
                                            <p className="text-lg font-bold text-neutral-900">₹{order.totalPrice}</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <p className="text-neutral-500">No orders found.</p>
                    )}
                </div>
            </main>
        </div>
    );
};


export default ConsumerDashboard;
