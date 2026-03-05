import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ShoppingBag,
    MapPin,
    Clock,
    CreditCard,
    Heart,
    ChevronRight,
    Package,
    Truck,
    LayoutDashboard,
    CheckCircle2,
    LogOut,
    Printer,
    Download,
    X,
    User,
    Phone,
    Map as MapIcon,
    Navigation2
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
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showReceipt, setShowReceipt] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
        navigate('/');
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                // 1. Define Starter Data (Professional placeholders)
                const starterOrders = [];

                // 2. Fetch API Data
                let apiOrders = [];
                try {
                    const response = await orderAPI.getMyOrders();
                    if (response?.data?.success) {
                        apiOrders = response.data.data;
                    }
                } catch (e) {
                    console.warn("API offline, showing demo data only");
                }

                // 3. Get Demo Data (Local session bookings)
                const demoOrders = JSON.parse(localStorage.getItem('f2f_demo_orders') || '[]');

                // 4. Merge Unique Orders with strict duplicate prevention
                const allUserOrders = [...demoOrders, ...apiOrders].reduce((acc, current) => {
                    const isNew = !acc.some(item => item._id === current._id);
                    if (isNew) {
                        acc.push(current);
                    }
                    return acc;
                }, []);

                // 5. Build final list: Real/Demo orders first, then fill with 4 samples for richness
                // This ensures that "many" bookings will ALL show up, plus the premium samples.
                const finalOrders = [...allUserOrders, ...starterOrders];
                setOrders(finalOrders);
            } catch (error) {
                console.error('Critical failure in fetchOrders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const renderOrders = () => (
        <div className="space-y-4">
            {loading ? (
                <div className="py-20 text-center">
                    <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-neutral-500 font-medium">Loading your orders...</p>
                </div>
            ) : orders.length > 0 ? (
                orders.map(order => (
                    <Card key={order._id} className="p-6 border-none shadow-premium hover:shadow-premium-hover transition-all">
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
                                    <p className="text-sm text-neutral-500">Order ID: #{order._id.slice(-6).toUpperCase()}</p>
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
                                <div className="flex flex-col gap-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        className="rounded-xl px-4"
                                        onClick={() => {
                                            setSelectedOrder(order);
                                            setShowReceipt(true);
                                        }}
                                    >
                                        View Receipt
                                    </Button>
                                    <Button variant="ghost" size="sm" className="rounded-xl text-primary-600 font-bold">Details</Button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-neutral-50 flex items-center gap-2 text-neutral-400 text-xs">
                            <MapPin className="w-3 h-3" />
                            <span>Delivering to: {order.shippingAddress || 'Green Valley Apt, Building 4, Sector 12, Pune'}</span>
                        </div>
                    </Card>
                ))
            ) : (
                <div className="py-20 text-center bg-white rounded-3xl shadow-sm border border-neutral-100">
                    <ShoppingBag className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                    <p className="text-neutral-500 mb-6">No orders found yet. Start shopping fresh produce!</p>
                    <Button onClick={() => navigate('/marketplace')} className="rounded-2xl px-8 py-3">Browse Marketplace</Button>
                </div>
            )}
        </div>
    );

    const renderTracking = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-bold text-neutral-900">Live Deliveries</h3>
            {orders.some(o => o.status !== 'Delivered') ? (
                orders.filter(o => o.status !== 'Delivered').map(order => (
                    <Card key={order._id} className="p-8 border-none shadow-premium">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="flex-1">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center">
                                        <Truck className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">In Transit</p>
                                        <h4 className="text-lg font-bold text-neutral-900">Order #{order._id.slice(-6).toUpperCase()}</h4>
                                    </div>
                                </div>

                                <div className="space-y-6 relative">
                                    <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-neutral-100" />
                                    {[
                                        { label: 'Order Confirmed', time: '10:00 AM', done: true },
                                        { label: 'Picked up from Farm', time: '11:45 AM', done: true },
                                        { label: 'Out for Delivery', time: 'Started 12:30 PM', done: true },
                                        { label: 'Arriving Soon', time: 'Est. 10 mins', done: false }
                                    ].map((step, i) => (
                                        <div key={i} className="flex gap-6 items-start relative z-10">
                                            <div className={`w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${step.done ? 'bg-primary-500 text-white' : 'bg-neutral-100 text-neutral-400'}`}>
                                                {step.done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                            </div>
                                            <div>
                                                <p className={`font-bold ${step.done ? 'text-neutral-900' : 'text-neutral-400'}`}>{step.label}</p>
                                                <p className="text-xs text-neutral-400">{step.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 bg-neutral-100/50 rounded-3xl p-1 overflow-hidden border border-neutral-100 relative min-h-[300px]">
                                {/* Satellite Map Integration */}
                                <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200"
                                        className="w-full h-full object-cover opacity-60 mix-blend-luminosity scale-110 group-hover/map:scale-100 transition-transform duration-[10s]"
                                        alt="Satellite"
                                    />
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
                                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-[scan_4s_linear_infinite]" />
                                </div>
                                <div className="absolute inset-0 p-4">
                                    {/* Abstract map lines */}
                                    <div className="w-full h-full relative overflow-hidden rounded-2xl border border-white/10 backdrop-blur-[1px]">
                                        {/* GPS HUD Overlay */}
                                        <div className="absolute top-4 left-4 font-mono text-[8px] text-emerald-400 space-y-0.5">
                                            <p className="opacity-50">SATELLITE SYNC: OK</p>
                                            <p>18.5204 N / 73.8567 E</p>
                                        </div>

                                        {/* Farmer Hub */}
                                        <div className="absolute top-[20%] left-[20%] flex flex-col items-center">
                                            <div className="p-2 bg-emerald-500 rounded-lg shadow-2xl shadow-emerald-500/50">
                                                <ShoppingBag className="w-4 h-4 text-white" />
                                            </div>
                                            <p className="text-[7px] font-black text-white bg-black/60 px-1 rounded mt-1 uppercase tracking-tighter">Farmer Hub</p>
                                        </div>

                                        {/* Your Home */}
                                        <div className="absolute bottom-[20%] right-[20%] flex flex-col items-center">
                                            <div className="p-2 bg-primary-600 rounded-lg shadow-2xl shadow-primary-600/50">
                                                <MapPin className="w-4 h-4 text-white" />
                                            </div>
                                            <p className="text-[7px] font-black text-white bg-black/80 px-1 rounded mt-1 uppercase tracking-tighter">Your Home</p>
                                        </div>

                                        {/* Agent Radar Contact */}
                                        <div className="absolute top-[40%] left-[45%] flex flex-col items-center">
                                            <div className="p-2 bg-amber-500 rounded-full shadow-2xl shadow-amber-500/50 relative">
                                                <Navigation2 className="w-4 h-4 text-white rotate-45" />
                                                <div className="absolute -inset-2 bg-amber-500/30 rounded-full animate-ping" />
                                            </div>
                                            <p className="text-[7px] font-black text-amber-400 bg-black/80 px-1 rounded mt-1 uppercase tracking-tighter">In Transit</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/10 flex items-center justify-between z-20">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-neutral-800 overflow-hidden border border-white/10 p-0.5">
                                            <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" alt="Agent" className="w-full h-full object-cover rounded-full" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-white">Rajesh Kumar</p>
                                            <p className="text-[10px] text-neutral-400 font-bold tracking-tight">Electric Fleet • 4.9 ★ • RK920</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
                                            <Phone className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 bg-white/5 rounded-xl text-white hover:bg-white/10 transition-all border border-white/10">
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))
            ) : (
                <div className="py-20 text-center bg-white rounded-3xl border border-neutral-100 shadow-sm">
                    <Truck className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                    <p className="text-neutral-500">No active deliveries at the moment.</p>
                </div>
            )}
        </div>
    );

    const renderFavorites = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Favorites List */}
            {[].length > 0 ? [].map((farmer, i) => (
                <Card key={i} className="p-0 overflow-hidden border-none shadow-premium hover:translate-y-[-4px] transition-all cursor-pointer">
                    <div className="h-40 relative">
                        <img src={farmer.image} alt={farmer.name} className="w-full h-full object-cover" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-rose-500 shadow-sm">
                            <Heart className="w-5 h-5 fill-current" />
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-neutral-900 text-lg">{farmer.name}</h4>
                            <div className="flex items-center gap-1 text-accent-500">
                                <Badge variant="warning">{farmer.rating} ★</Badge>
                            </div>
                        </div>
                        <p className="text-sm text-neutral-400 flex items-center gap-1 mb-4">
                            <MapPin className="w-3 h-3" /> {farmer.location}
                        </p>
                        <div className="flex justify-between items-center pt-4 border-t border-neutral-50">
                            <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">{farmer.products} Products</p>
                            <Button variant="ghost" size="sm" className="text-primary-600 font-bold hover:bg-primary-50 rounded-xl">View Shop</Button>
                        </div>
                    </div>
                </Card>
            )) : (
                <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-neutral-200">
                    <Heart className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                    <p className="text-neutral-500 font-medium">No saved farmers yet.</p>
                </div>
            )}
        </div>
    );

    const renderWallet = () => (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 bg-neutral-900 text-white border-none shadow-xl shadow-neutral-200 col-span-1 md:col-span-2 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-xs font-black text-neutral-400 uppercase tracking-widest mb-2">Available Balance</p>
                        <h3 className="text-4xl font-black mb-10">₹0.00</h3>
                        <div className="flex gap-4">
                            <Button className="bg-white text-neutral-900 hover:bg-neutral-100 rounded-2xl px-8">Add Money</Button>
                            <Button variant="ghost" className="text-white hover:bg-white/10 rounded-2xl">Wallet Settings</Button>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                </Card>
                <Card className="p-8 border-none shadow-premium bg-primary-50">
                    <CreditCard className="w-8 h-8 text-primary-600 mb-4" />
                    <p className="text-sm font-bold text-neutral-900 mb-1">Saved Card</p>
                    <p className="text-xs text-neutral-500 mb-6">HDFC Bank • • • • 4421</p>
                    <Button variant="secondary" size="sm" className="w-full rounded-xl py-3 border-primary-200 text-primary-700">Change Method</Button>
                </Card>
            </div>

            <h3 className="text-xl font-bold text-neutral-900">Recent Transactions</h3>
            <Card className="p-0 border-none shadow-premium overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-neutral-50 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                            <tr>
                                <th className="px-8 py-5">Date</th>
                                <th className="px-8 py-5">Transaction ID</th>
                                <th className="px-8 py-5">Amount</th>
                                <th className="px-8 py-5 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-50">
                            {[...orders, ...Array(5).fill(null)].slice(0, 5).map((order, idx) => {
                                if (order) {
                                    return (
                                        <tr key={order._id} className="text-sm hover:bg-neutral-50/50 transition-colors">
                                            <td className="px-8 py-5 font-semibold text-neutral-600">{new Date(order.createdAt).toLocaleDateString()}</td>
                                            <td className="px-8 py-5">
                                                <p className="font-bold text-neutral-900">#TXN-{order._id.slice(-8).toUpperCase()}</p>
                                                <p className="text-[10px] text-neutral-400 uppercase font-black">Purchase at {order.products?.[0]?.product?.name || 'Fresh Market'}</p>
                                            </td>
                                            <td className="px-8 py-5 font-bold text-neutral-900">₹{order.totalPrice}</td>
                                            <td className="px-8 py-5 text-right">
                                                <Badge variant="success">Completed</Badge>
                                            </td>
                                        </tr>
                                    );
                                }
                                // Fallback mock data to ensure 5 rows
                                return (
                                    <tr key={`mock-${idx}`} className="text-sm hover:bg-neutral-50/50 transition-colors opacity-60">
                                        <td className="px-8 py-5 font-semibold text-neutral-600">02/03/2026</td>
                                        <td className="px-8 py-5">
                                            <p className="font-bold text-neutral-900">#TXN-HD82K9LW</p>
                                            <p className="text-[10px] text-neutral-400 uppercase font-black">Monthly Subscription</p>
                                        </td>
                                        <td className="px-8 py-5 font-bold text-neutral-900">₹499</td>
                                        <td className="px-8 py-5 text-right">
                                            <Badge variant="success">Completed</Badge>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );

    const renderReceiptView = () => {
        if (!selectedOrder) return null;

        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowReceipt(false)} />
                <Card className="w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl relative z-10 overflow-hidden border-none animate-in fade-in zoom-in duration-300">
                    <div className="absolute top-8 right-8">
                        <button
                            onClick={() => setShowReceipt(false)}
                            className="p-3 bg-neutral-100 hover:bg-neutral-200 rounded-2xl text-neutral-500 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="p-10 md:p-14">
                        <div className="flex items-center gap-3 mb-12">
                            <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-primary-200 font-sans">f</div>
                            <div>
                                <h2 className="text-2xl font-black text-neutral-900 tracking-tighter">Farm2Food</h2>
                                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Order Receipt</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-10 mb-12">
                            <div>
                                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2">Billed To</p>
                                <div className="space-y-1">
                                    <p className="font-bold text-neutral-900">Valued Customer</p>
                                    <p className="text-xs text-neutral-500 leading-relaxed">
                                        {selectedOrder.shippingAddress || 'Green Valley Apt, Building 4, Sector 12, Pune'}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2">Invoice Details</p>
                                <div className="space-y-1">
                                    <p className="font-bold text-neutral-900">#{selectedOrder._id.slice(-8).toUpperCase()}</p>
                                    <p className="text-xs text-neutral-500">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                                    <Badge variant="success" className="mt-2 text-[8px] uppercase font-black">Paid via Card</Badge>
                                </div>
                            </div>
                        </div>

                        <div className="border-y border-neutral-100 py-8 mb-10">
                            <table className="w-full border-collapse">
                                <thead className="text-[10px] text-neutral-400 font-black uppercase tracking-widest text-left">
                                    <tr>
                                        <th className="pb-4">Item Description</th>
                                        <th className="pb-4 text-center">Qty</th>
                                        <th className="pb-4 text-right">Unit Price</th>
                                        <th className="pb-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm font-bold text-neutral-700">
                                    {selectedOrder.products.map((item, idx) => (
                                        <tr key={idx}>
                                            <td className="py-3 text-neutral-900">{item.product?.name || 'Fresh Produce'}</td>
                                            <td className="py-3 text-center text-neutral-400">x{item.quantity}</td>
                                            <td className="py-3 text-right text-neutral-400">₹{item.price}</td>
                                            <td className="py-3 text-right text-neutral-900">₹{item.price * item.quantity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-end mb-12">
                            <div className="w-full max-w-[240px] space-y-3">
                                <div className="flex justify-between text-sm text-neutral-400 font-bold">
                                    <span>Subtotal</span>
                                    <span>₹{selectedOrder.totalPrice}</span>
                                </div>
                                <div className="flex justify-between text-sm text-neutral-400 font-bold">
                                    <span>Delivery Fee</span>
                                    <span className="text-emerald-600">FREE</span>
                                </div>
                                <div className="flex justify-between text-xl font-black text-neutral-900 pt-3 border-t border-neutral-100">
                                    <span>Total Paid</span>
                                    <span>₹{selectedOrder.totalPrice}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button className="flex-1 rounded-2xl py-4 font-black flex items-center justify-center gap-2">
                                <Download className="w-5 h-5" />
                                Download PDF
                            </Button>
                            <Button variant="secondary" className="flex-1 rounded-2xl py-4 font-black flex items-center justify-center gap-2">
                                <Printer className="w-5 h-5" />
                                Print Receipt
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        );
    };

    return (
        <div className="flex bg-neutral-50 min-h-screen relative">
            {showReceipt && renderReceiptView()}
            <Sidebar
                active={activeTab}
                items={CONSUMER_MENU}
                onLogout={handleLogout}
                onItemClick={(id) => setActiveTab(id)}
                brand="f"
            />

            <main className="flex-1 ml-24 lg:ml-72 p-8 lg:p-12 overflow-y-auto">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-neutral-900 tracking-tight">
                            {CONSUMER_MENU.find(i => i.id === activeTab)?.label}
                        </h1>
                        <p className="text-neutral-500 mt-1 font-medium">Manage your fresh farm ecosystem</p>
                    </div>
                    <div
                        onClick={handleLogout}
                        className="relative w-12 h-12 rounded-2xl bg-neutral-200 overflow-hidden border-2 border-white shadow-sm cursor-pointer hover:border-primary-500 transition-all group"
                        title="Log Out"
                    >
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde" alt="Avatar" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <LogOut className="w-5 h-5 text-primary-700" />
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    {activeTab === 'dashboard' && renderOrders()}
                    {activeTab === 'tracking' && renderTracking()}
                    {activeTab === 'favorites' && renderFavorites()}
                    {activeTab === 'wallet' && renderWallet()}
                </div>
            </main>
        </div>
    );
};


export default ConsumerDashboard;
