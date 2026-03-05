import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Truck,
    MapPin,
    Clock,
    CheckCircle2,
    Navigation,
    Phone,
    Package,
    LayoutDashboard,
    LogOut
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
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('deliveries');
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
        navigate('/');
    };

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
            <aside className="fixed left-0 top-0 h-full w-24 lg:w-72 bg-white border-r border-neutral-100 z-50">
                <div className="p-8 mb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary-200">T</div>
                        <span className="text-xl font-black text-neutral-900 hidden lg:block tracking-tighter">Farm2Food</span>
                    </div>
                </div>

                <nav className="px-4 space-y-2">
                    {TRANSPORT_MENU.map(item => (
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
                        <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Logistics Hub</h1>
                        <p className="text-neutral-500 mt-1 font-medium">Manage farm-to-retail delivery shipments</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl text-primary-700 font-bold text-xs">
                            <Truck className="w-4 h-4" />
                            Active Tracking
                        </div>
                        <div
                            onClick={handleLogout}
                            className="w-12 h-12 rounded-2xl bg-neutral-200 overflow-hidden border-2 border-white shadow-sm cursor-pointer hover:border-primary-500 transition-all group"
                            title="Log Out"
                        >
                            <img src="https://images.unsplash.com/photo-1559839734-2b71fc997b61" alt="Driver" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <LogOut className="w-5 h-5 text-primary-700" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    {activeTab === 'deliveries' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {loading ? (
                                <div className="col-span-full py-20 text-center">
                                    <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
                                    <p className="text-neutral-500">Syncing delivery dispatch...</p>
                                </div>
                            ) : deliveries.length > 0 ? (
                                deliveries.map(delivery => (
                                    <Card key={delivery._id} className="p-0 border-none shadow-premium hover:shadow-premium-hover transition-all overflow-hidden group">
                                        <div className="h-2 bg-primary-500" />
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-6">
                                                <div>
                                                    <Badge variant={delivery.deliveryStatus === 'In Transit' ? 'accent' : 'neutral'} className="mb-2 uppercase text-[10px] font-black tracking-widest">
                                                        {delivery.deliveryStatus}
                                                    </Badge>
                                                    <h3 className="text-lg font-black text-neutral-900">Order #{delivery.order?._id.slice(-6).toUpperCase() || 'TXN-88'}</h3>
                                                </div>
                                                <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center text-neutral-400 group-hover:bg-primary-50 group-hover:text-primary-500 transition-colors">
                                                    <Package className="w-6 h-6" />
                                                </div>
                                            </div>

                                            <div className="space-y-4 mb-8">
                                                <div className="flex gap-4">
                                                    <div className="flex flex-col items-center pt-1">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-primary-500 shadow-sm shadow-primary-200" />
                                                        <div className="w-0.5 h-12 border-l-2 border-dotted border-neutral-200 my-1" />
                                                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-200" />
                                                    </div>
                                                    <div className="flex-1 space-y-4">
                                                        <div>
                                                            <p className="text-[10px] text-neutral-400 font-black uppercase tracking-widest mb-1">Pickup From</p>
                                                            <p className="text-sm font-bold text-neutral-700">Kalyan Farm, Nashik</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] text-neutral-400 font-black uppercase tracking-widest mb-1">Deliver To</p>
                                                            <p className="text-sm font-bold text-neutral-700">{delivery.order?.consumer?.location || 'Green Valley Apt, Pune'}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between pt-6 border-t border-neutral-50">
                                                <div className="flex items-center gap-2 text-neutral-500 text-xs font-bold">
                                                    <Clock className="w-4 h-4" />
                                                    <span>Est: {delivery.estimatedDeliveryDate ? new Date(delivery.estimatedDeliveryDate).toLocaleDateString() : 'Today, 4 PM'}</span>
                                                </div>
                                                {delivery.deliveryStatus !== 'Delivered' && (
                                                    <Button
                                                        variant="primary"
                                                        size="sm"
                                                        className="rounded-xl px-4 py-2 text-xs"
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
                                <div className="col-span-full py-20 text-center bg-white rounded-3xl shadow-sm border border-neutral-100">
                                    <Truck className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                                    <p className="text-neutral-500 font-medium">No active deliveries assigned currently.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {(activeTab === 'route' || activeTab === 'history') && (
                        <Card className="p-20 text-center border-none shadow-premium bg-white">
                            <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                {TRANSPORT_MENU.find(i => i.id === activeTab)?.icon && React.createElement(TRANSPORT_MENU.find(i => i.id === activeTab).icon, { className: "w-8 h-8 text-neutral-400" })}
                            </div>
                            <h3 className="text-2xl font-black text-neutral-900 mb-2">{TRANSPORT_MENU.find(i => i.id === activeTab)?.label} Tracking</h3>
                            <p className="text-neutral-500 max-w-sm mx-auto mb-8 font-medium italic">Streaming active GPS and historical route data from the logistics core.</p>
                            <Button variant="secondary" onClick={() => setActiveTab('deliveries')} className="rounded-2xl">Return to Deliveries</Button>
                        </Card>
                    )}
                </div>
            </main>
        </div>
    );
};

export default TransportDashboard;
