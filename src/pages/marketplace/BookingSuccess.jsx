import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
    CheckCircle2,
    ArrowRight,
    Download,
    Home,
    ShoppingBag,
    MapPin,
    Calendar,
    User,
    QrCode,
    ShieldCheck,
    Truck
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const BookingSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { order, product, cartItems, uniqueCode, address, totalPrice, isCartOrder } = location.state || {};

    if (!order) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
                <Card className="p-8 text-center max-w-md border-none shadow-2xl">
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mb-4">No Active Booking</h2>
                    <p className="text-slate-500 mb-8 font-medium">It looks like your session has expired or the booking wasn't completed.</p>
                    <Button onClick={() => navigate('/marketplace')} className="w-full rounded-2xl py-4 font-black uppercase tracking-widest text-xs">Explore Marketplace</Button>
                </Card>
            </div>
        );
    }

    const itemsToDisplay = isCartOrder ? cartItems : [{ ...product, quantity: order.quantity }];

    return (
        <div className="min-h-screen bg-[#fcfdfe] pt-24 pb-16 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Success Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-emerald-500 text-white mb-8 shadow-2xl shadow-emerald-200 rotate-12">
                        <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Order Confirmed!</h1>
                    <p className="text-slate-400 text-lg font-bold">Your fresh harvest journey has begun.</p>
                </div>

                {/* Professional Receipt */}
                <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-50 print:border-none print:shadow-none">
                    {/* Receipt Banner */}
                    <div className="bg-[#0a2e1f] p-10 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                        <div className="relative z-10">
                            <p className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Booking Identification</p>
                            <h2 className="text-3xl font-black tracking-widest">{uniqueCode}</h2>
                        </div>
                        <div className="bg-white p-3 rounded-2xl relative z-10">
                            <QrCode className="w-12 h-12 text-[#0a2e1f]" />
                        </div>
                    </div>

                    <div className="p-8 md:p-12 space-y-12">
                        {/* Order Items */}
                        <div className="space-y-6">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-3">Itemized Harvest List</p>
                            <div className="space-y-4">
                                {itemsToDisplay.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-6 p-4 rounded-3xl hover:bg-slate-50 transition-colors group">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-100">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-slate-900">{item.name}</h4>
                                            <p className="text-xs font-bold text-slate-400">{item.quantity} {item.unit} x ₹{item.price}</p>
                                        </div>
                                        <p className="font-black text-slate-900">₹{item.price * item.quantity}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Totals Section */}
                        <div className="bg-slate-50 rounded-[2.5rem] p-8 space-y-4">
                            <div className="flex justify-between text-sm font-bold text-slate-500">
                                <span>Subtotal</span>
                                <span>₹{totalPrice}</span>
                            </div>
                            <div className="flex justify-between text-sm font-bold text-slate-500">
                                <span>Delivery Fee</span>
                                <span className="text-emerald-600">FREE</span>
                            </div>
                            <div className="flex justify-between items-end pt-4 border-t border-slate-200">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount to Pay (COD)</span>
                                <span className="text-4xl font-black text-slate-900">₹{totalPrice}</span>
                            </div>
                        </div>

                        {/* Customer Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                                    <User className="w-3.5 h-3.5" /> Customer Identity
                                </div>
                                <div className="pl-1">
                                    <p className="text-xl font-black text-slate-900">{order.userName || 'Valued Farmer-Friend'}</p>
                                    <p className="text-sm font-bold text-slate-400 mt-1">Confirmed Subscriber</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                                    <MapPin className="w-3.5 h-3.5" /> Drop-off Point
                                </div>
                                <div className="pl-1">
                                    <p className="text-sm font-black text-slate-700 leading-relaxed italic border-l-4 border-emerald-100 pl-4 py-1 bg-emerald-50/30 rounded-r-xl">
                                        {address}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                                    <Calendar className="w-3.5 h-3.5" /> Booking Window
                                </div>
                                <div className="pl-1">
                                    <p className="font-black text-slate-900">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    <p className="text-sm font-bold text-slate-400">Order Placed Successfully</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                                    <Truck className="w-3.5 h-3.5" /> Shipment Profile
                                </div>
                                <div className="pl-1">
                                    <div className="inline-flex items-center px-4 py-1 rounded-full bg-amber-50 text-amber-600 border border-amber-100 text-[10px] font-black uppercase tracking-widest">
                                        Pending Delivery (COD)
                                    </div>
                                    <p className="text-xs font-bold text-slate-400 mt-2">Expected within 48 hours</p>
                                </div>
                            </div>
                        </div>

                        {/* Security Note */}
                        <div className="bg-emerald-50 rounded-[2rem] p-6 flex gap-4 items-start">
                            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
                            <p className="text-sm font-medium text-emerald-800 leading-relaxed">
                                <span className="font-black uppercase tracking-widest text-[10px] block mb-1">Verification Required</span>
                                Please provide the code <span className="font-black bg-white px-2 py-0.5 rounded-lg border border-emerald-100">{uniqueCode}</span> to our delivery partner at the time of arrival to verify the package freshness.
                            </p>
                        </div>
                    </div>

                    {/* Receipt Footer */}
                    <div className="bg-slate-50 p-8 border-t border-slate-100 flex flex-col sm:flex-row gap-4 print:hidden">
                        <Button
                            variant="secondary"
                            className="flex-1 py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200"
                            onClick={() => window.print()}
                        >
                            <Download className="w-4 h-4" /> Download PDF Receipt
                        </Button>
                        <Button
                            className="flex-1 py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-emerald-200"
                            onClick={() => navigate('/marketplace')}
                        >
                            Return to Village Market <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                {/* Secondary Navigation */}
                <div className="mt-16 flex flex-wrap justify-center gap-12 print:hidden">
                    <Link to="/" className="flex items-center gap-3 text-slate-400 hover:text-emerald-600 font-black uppercase text-[10px] tracking-widest transition-all">
                        <Home className="w-4 h-4" /> Home
                    </Link>
                    <Link to="/consumer" className="flex items-center gap-3 text-emerald-600 hover:text-emerald-700 font-black uppercase text-[10px] tracking-widest transition-all">
                        <ShoppingBag className="w-4 h-4" /> Tracking Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookingSuccess;
