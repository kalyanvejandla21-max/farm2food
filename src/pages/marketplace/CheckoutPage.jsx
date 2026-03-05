import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    MapPin,
    Truck,
    CreditCard,
    ShieldCheck,
    Loader2
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';

const CheckoutPage = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [address, setAddress] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
    const [booking, setBooking] = useState(false);

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (!userInfo) {
            navigate('/join');
            return;
        }
        const parsedUser = JSON.parse(userInfo);
        setUser(parsedUser);
        setAddress(parsedUser.location || '');

        if (cartItems.length === 0) {
            navigate('/marketplace');
        }
    }, [cartItems, navigate]);

    const handleCheckout = (e) => {
        e.preventDefault();
        setBooking(true);

        const uniqueCode = `F2F-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

        // PERSIST FOR DEMO: Save to localStorage so it shows up in dashboard
        const mockOrder = {
            _id: 'ORDER-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9),
            user: user?._id || 'mock-user-123',
            userName: user?.name || 'Valued Customer',
            totalPrice: cartTotal,
            shippingAddress: address,
            phoneNumber: phoneNumber,
            products: cartItems.map(item => ({
                product: {
                    _id: item._id,
                    name: item.name,
                    image: item.image,
                    price: item.price
                },
                quantity: item.quantity,
                price: item.price
            })),
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        const existingDemoOrders = JSON.parse(localStorage.getItem('f2f_demo_orders') || '[]');
        localStorage.setItem('f2f_demo_orders', JSON.stringify([mockOrder, ...existingDemoOrders]));

        // Mocking a successful booking delay
        setTimeout(() => {
            // Navigate to success page with multi-product context
            navigate('/booking-success', {
                state: {
                    order: mockOrder,
                    cartItems: [...cartItems],
                    uniqueCode,
                    address,
                    totalPrice: cartTotal,
                    isCartOrder: true
                }
            });
            clearCart();
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <Navbar />
            <main className="flex-1 pt-24 pb-20 px-4 md:px-8">
                <div className="max-w-5xl mx-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition mb-6 font-bold uppercase text-[10px] tracking-widest"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back to Bag
                    </button>

                    <h1 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Checkout</h1>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Form Section */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card className="p-8 rounded-[2.5rem] bg-white shadow-sm border-none">
                                <form onSubmit={handleCheckout} className="space-y-8">
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            Shipping Details
                                        </h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input label="Recipient Name" value={user?.name || ''} disabled />
                                            <Input
                                                label="Contact Phone"
                                                placeholder="e.g. +91 98765 43210"
                                                required
                                                value={phoneNumber}
                                                onChange={(e) => setPhoneNumber(e.target.value)}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Delivery Address</label>
                                            <textarea
                                                className="w-full bg-slate-50 border-none rounded-[1.5rem] p-5 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all min-h-[120px] font-medium text-slate-900"
                                                placeholder="Flat/House No., Colony, Landmark, City, State"
                                                required
                                                value={address}
                                                onChange={(e) => setAddress(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-6 pt-4">
                                        <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                                                <CreditCard className="w-5 h-5" />
                                            </div>
                                            Payment Method
                                        </h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div
                                                onClick={() => setPaymentMethod('Cash on Delivery')}
                                                className={`cursor-pointer p-5 rounded-[1.5rem] border-2 transition-all flex items-center gap-4 ${paymentMethod === 'Cash on Delivery' ? 'border-emerald-600 bg-emerald-50/50' : 'border-slate-100 hover:border-slate-200 bg-slate-50'}`}
                                            >
                                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'Cash on Delivery' ? 'border-emerald-600 bg-emerald-600' : 'border-slate-300'}`}>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-900 text-sm">Cash on Delivery</p>
                                                    <p className="text-[10px] font-bold text-slate-400">Pay when you receive</p>
                                                </div>
                                            </div>

                                            <div className="p-5 rounded-[1.5rem] border-2 border-dashed border-slate-200 bg-slate-50/30 flex items-center gap-4 opacity-50 grayscale">
                                                <div className="w-6 h-6 rounded-full border-2 border-slate-200" />
                                                <div>
                                                    <p className="font-black text-slate-400 text-sm">Online Payment</p>
                                                    <p className="text-[10px] font-bold text-slate-400 italic">Coming Soon</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-emerald-200 h-20"
                                        disabled={booking}
                                    >
                                        {booking ? (
                                            <div className="flex items-center gap-3">
                                                <Loader2 className="w-6 h-6 animate-spin" />
                                                Processing Order...
                                            </div>
                                        ) : (
                                            `Place Order • ₹${cartTotal}`
                                        )}
                                    </Button>
                                </form>
                            </Card>
                        </div>

                        {/* Order Summary */}
                        <div className="space-y-6">
                            <Card className="p-8 rounded-[2.5rem] bg-[#0a2e1f] text-emerald-50 shadow-2xl shadow-emerald-900/20 border-none sticky top-24">
                                <h3 className="text-xl font-black mb-8 border-b border-white/10 pb-4">Booking Summary</h3>

                                <div className="space-y-6 mb-10 max-h-[300px] overflow-y-auto no-scrollbar">
                                    {cartItems.map((item) => (
                                        <div key={item._id} className="flex gap-4 items-center">
                                            <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-sm truncate">{item.name}</p>
                                                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{item.quantity} {item.unit} x ₹{item.price}</p>
                                            </div>
                                            <p className="font-black">₹{item.price * item.quantity}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-4 pt-6 border-t border-white/10">
                                    <div className="flex justify-between text-sm font-bold opacity-60">
                                        <span>Total Items</span>
                                        <span>{cartItems.length}</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-bold opacity-60">
                                        <span>Delivery Fee</span>
                                        <span className="text-emerald-400">FREE</span>
                                    </div>
                                    <div className="flex justify-between items-end pt-2">
                                        <span className="font-black text-emerald-400 uppercase tracking-widest text-[10px]">Grand Total</span>
                                        <span className="text-4xl font-black">₹{cartTotal}</span>
                                    </div>
                                </div>

                                <div className="mt-10 grid grid-cols-2 gap-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                                        <span className="text-[8px] font-black uppercase tracking-widest opacity-50">Verified</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <Truck className="w-6 h-6 text-emerald-400" />
                                        <span className="text-[8px] font-black uppercase tracking-widest opacity-50">Express</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CheckoutPage;
