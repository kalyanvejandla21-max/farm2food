import React, { useState, useEffect } from 'react';
import {
    Truck,
    MapPin,
    Clock,
    CheckCircle2,
    Navigation,
    Phone,
    Package,
    LayoutDashboard
} from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { deliveryAPI } from '../../services/api';

const TRANSPORT_MENU = [
    { id: 'deliveries', label: 'Deliveries', icon: Truck },
    { id: 'route', label: 'Active Route', icon: Navigation },
    { id: 'history', label: 'History', icon: Clock }
];

const TransportDashboard = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDeliveries = async () => {
            try {
                const response = await deliveryAPI.getAssigned();
                if (response.data.success) {
                    setDeliveries(response.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch deliveries:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDeliveries();
    }, []);

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const response = await deliveryAPI.updateStatus(id, newStatus);
            if (response.data.success) {
                // Update local state to reflect change
                setDeliveries(prev => prev.map(d => d._id === id ? { ...d, deliveryStatus: newStatus } : d));
            }
        } catch (error) {
            console.error("Failed to update status:", error);
        }
    };

    return (
        <div className="flex bg-neutral-50 min-h-screen">
            <Sidebar items={TRANSPORT_MENU} active="deliveries" />

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900">Transport Logistics</h1>
                        <p className="text-neutral-500 mt-1">Manage farm-to-retail delivery shipments</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-xl text-blue-700 font-bold text-sm">
                            <Truck className="w-4 h-4" />
                            Vehicle: Active Tracking
                        </div>
                    </div>
                </div>

                {/* Delivery Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loading ? (
                        <div className="col-span-full py-6 text-center text-neutral-500">Loading deliveries...</div>
                    ) : deliveries.length > 0 ? (
                        deliveries.map(delivery => (
                            <Card key={delivery._id} className="p-0 border-l-4 border-l-primary-500">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <Badge variant={delivery.deliveryStatus === 'In Transit' ? 'accent' : 'neutral'} className="mb-2">
                                                {delivery.deliveryStatus}
                                            </Badge>
                                            <h3 className="text-lg font-bold text-neutral-900">Order #{delivery.order?._id.slice(-6) || 'Unknown'}</h3>
                                        </div>
                                        <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center">
                                            <Package className="w-5 h-5 text-neutral-400" />
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex gap-3">
                                            <div className="flex flex-col items-center pt-1">
                                                <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                                                <div className="w-0.5 h-10 border-l-2 border-dotted border-neutral-200 my-1"></div>
                                                <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                                            </div>
                                            <div className="flex-1 space-y-3">
                                                <div>
                                                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Products</p>
                                                    <p className="text-sm font-bold text-neutral-700">
                                                        {delivery.order?.products?.map(p => p.product?.name).join(', ') || 'N/A'}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Deliver To</p>
                                                    <p className="text-sm font-bold text-neutral-700">{delivery.order?.consumer?.location || 'Unknown location'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-neutral-50">
                                        <div className="flex items-center gap-2 text-neutral-500 text-sm">
                                            <Clock className="w-4 h-4" />
                                            <span>Est: {delivery.estimatedDeliveryDate ? new Date(delivery.estimatedDeliveryDate).toLocaleDateString() : 'TBD'}</span>
                                        </div>
                                        {delivery.deliveryStatus !== 'Delivered' && (
                                            <Button
                                                variant="primary"
                                                size="sm"
                                                className="rounded-xl"
                                                onClick={() => handleUpdateStatus(delivery._id, 'Delivered')}
                                            >
                                                Mark Delivered
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full py-6 text-center text-neutral-500">No active deliveries assigned yet.</div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default TransportDashboard;
