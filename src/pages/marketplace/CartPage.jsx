import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    ArrowLeft,
    CreditCard,
    ChevronRight,
    Truck,
    ShieldCheck
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-[#f8fafc] flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center p-4 pt-24 text-center">
                    <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-300 mb-6">
                        <ShoppingBag className="w-12 h-12" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 mb-2">Your cart is fresh out of items!</h2>
                    <p className="text-slate-500 mb-8 max-w-sm">Discover local harvests and help farmers by starting your first order today.</p>
                    <Link to="/marketplace">
                        <Button className="rounded-2xl px-8 shadow-xl shadow-emerald-200">
                            Go to Marketplace
                        </Button>
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col">
            <Navbar />
            <div className="flex-1 pt-24 pb-20 px-4 md:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center gap-4 mb-10">
                        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-xl transition-colors text-slate-400">
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
                        <span className="ml-2 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-black rounded-full uppercase">
                            {cartItems.length} Products
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <Card key={item._id} className="p-4 border-none shadow-sm hover:shadow-md transition-all rounded-[2rem] bg-white group">
                                    <div className="flex gap-4 sm:gap-6">
                                        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">{item.category}</p>
                                                    <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">{item.name}</h3>
                                                    <p className="text-sm font-bold text-slate-400">Seller: <span className="text-slate-600">{item.farmer?.name || 'Local Farm'}</span></p>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-100">
                                                    <button
                                                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white transition text-slate-400 hover:text-slate-900"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="w-10 text-center font-black text-slate-900 text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white transition text-slate-400 hover:text-slate-900"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-bold text-slate-400 line-through">₹{(item.price * 1.2).toFixed(0)}</p>
                                                    <p className="text-xl font-black text-slate-900 tracking-tighter">₹{item.price * item.quantity}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {/* Summary Box */}
                        <div className="space-y-6">
                            <Card className="p-8 border-none shadow-2xl shadow-slate-200/50 rounded-[3rem] sticky top-24 bg-white overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                                <h2 className="text-xl font-black text-slate-900 mb-8 border-b border-slate-50 pb-4">Order Summary</h2>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-500 font-bold">
                                        <span>Subtotal</span>
                                        <span>₹{cartTotal}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500 font-bold">
                                        <span>Delivery</span>
                                        <span className="text-emerald-500">FREE</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500 font-bold">
                                        <span>Discount</span>
                                        <span className="text-rose-500">-₹0</span>
                                    </div>
                                    <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                                        <span className="text-slate-900 font-black">Total Amount</span>
                                        <span className="text-3xl font-black text-slate-900">₹{cartTotal}</span>
                                    </div>
                                </div>

                                <Button
                                    size="lg"
                                    className="w-full rounded-2xl py-4 flex items-center justify-center gap-3 shadow-xl shadow-emerald-200"
                                    onClick={() => navigate('/checkout')}
                                >
                                    Proceed to Checkout <ChevronRight className="w-4 h-4" />
                                </Button>

                                <div className="mt-8 space-y-4">
                                    <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                        Secure Payments Guaranteed
                                    </div>
                                    <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        <Truck className="w-4 h-4 text-emerald-500" />
                                        Express Farm-to-Door Delivery
                                    </div>
                                </div>
                            </Card>

                            <button
                                onClick={clearCart}
                                className="w-full py-4 text-slate-400 font-bold hover:text-rose-500 transition-colors uppercase text-[10px] tracking-widest flex items-center justify-center gap-2"
                            >
                                <Trash2 className="w-4 h-4" /> Clear Shopping Bag
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CartPage;
