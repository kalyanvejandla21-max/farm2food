import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    ChevronLeft,
    ChevronRight,
    ShoppingBag,
    MapPin,
    Calendar,
    Truck,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ShieldCheck,
    Leaf,
    User,
    Star,
    Check,
    Heart
} from 'lucide-react';

import { productAPI } from '../../services/api';
import { MOCK_PRODUCTS_LIST } from '../../data/mockData';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(() => MOCK_PRODUCTS_LIST.find(p => p._id === id));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            // We already show mock data if found by ID, so we just try to update from API
            try {
                const { data } = await productAPI.getById(id);
                if (data.success) {
                    setProduct(data.data);
                }
            } catch (err) {
                console.warn('API fetch failed, staying with mock data.');
                if (!product) {
                    const foundProduct = MOCK_PRODUCTS_LIST.find(p => p._id === id);
                    if (foundProduct) {
                        setProduct(foundProduct);
                        setError(null);
                    } else {
                        setError('Product details are unavailable in demo mode for this specific ID.');
                    }
                }
            }
        };

        fetchProduct();
    }, [id]);

    const handleQuantityChange = (type) => {
        if (type === 'inc' && quantity < product.stock) {
            setQuantity(quantity + 1);
        } else if (type === 'dec' && quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-4" />
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Fetching Harvest Details...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 text-center">
                    <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-6" />
                    <h2 className="text-3xl font-black text-slate-900 mb-2">Oops!</h2>
                    <p className="text-slate-500 mb-10 leading-relaxed font-medium">{error || 'Product not found'}</p>
                    <Button
                        onClick={() => navigate('/marketplace')}
                        className="w-full rounded-2xl py-4"
                    >
                        Back to Marketplace
                    </Button>
                </div>
            </div>
        );
    }

    const {
        name,
        image,
        price,
        unit,
        farmer,
        location,
        category,
        harvestDate,
        stock,
        qualityBadge,
        deliveryEstimate,
        description
    } = product;

    return (
        <div className="min-h-screen bg-[#fcfdfe] flex flex-col">
            <Navbar />
            <div className="pt-24 pb-20 px-4 md:px-8 flex-1">
                <div className="max-w-7xl mx-auto">
                    {/* Breadcrumbs */}
                    <button
                        onClick={() => navigate('/marketplace')}
                        className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition mb-10 font-bold uppercase text-[10px] tracking-widest group"
                    >
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Marketplace / {category} / {name}
                    </button>

                    <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/40 overflow-hidden border border-slate-50">
                        <div className="flex flex-col lg:flex-row">

                            {/* Image Section */}
                            <div className="w-full lg:w-3/5 p-4 md:p-10">
                                <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-slate-50 border border-slate-100 relative group">
                                    <img
                                        src={image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200'}
                                        alt={name}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />
                                    <div className="absolute top-8 left-8 flex flex-col gap-3">
                                        <div className="px-4 py-2 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl text-[10px] font-black uppercase tracking-widest text-emerald-700">
                                            {category}
                                        </div>
                                        {qualityBadge && (
                                            <div className="px-4 py-2 rounded-2xl bg-emerald-600 shadow-xl text-[10px] font-black uppercase tracking-widest text-white">
                                                {qualityBadge}
                                            </div>
                                        )}
                                    </div>
                                    <button className="absolute top-8 right-8 p-4 bg-white/90 backdrop-blur-md rounded-2xl text-slate-400 hover:text-rose-500 shadow-xl transition-all">
                                        <Heart className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Details Section */}
                            <div className="w-full lg:w-2/5 p-8 md:p-12 lg:pl-0 flex flex-col">
                                <div className="mb-8">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Star className="w-4 h-4 text-emerald-500 fill-current" />
                                        <span className="text-xs font-black text-slate-900">4.9</span>
                                        <span className="text-xs text-slate-400 font-bold">(120+ Reviews)</span>
                                    </div>
                                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight mb-4">{name}</h1>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-black text-emerald-600">₹{price}</span>
                                        <span className="text-slate-400 font-bold text-lg">/ {unit}</span>
                                    </div>
                                </div>

                                <p className="text-slate-500 leading-relaxed mb-10 text-lg font-medium">
                                    {description || `High-quality ${name.toLowerCase()} harvested fresh from the fields of ${location || 'local farms'}. Our produce is grown with care and delivered directly to your doorstep to ensure maximum freshness and nutritional value.`}
                                </p>

                                {/* Specs Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-10">
                                    <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 space-y-1">
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Harvested</p>
                                        <p className="text-sm font-black text-slate-900">{new Date(harvestDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</p>
                                    </div>
                                    <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 space-y-1">
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Delivery</p>
                                        <p className="text-sm font-black text-slate-900">{deliveryEstimate || 'Next Day'}</p>
                                    </div>
                                </div>

                                {/* Farmer Info Layer */}
                                <div className="mb-10 p-6 rounded-[2.5rem] bg-emerald-50/50 border border-emerald-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-emerald-100 p-1">
                                            <img src="https://images.unsplash.com/photo-1595273670150-db0a3d39d0c5?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover rounded-[1.2rem]" alt="Farmer" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="font-black text-slate-900">{farmer?.name || 'Venkatesh Rao'}</p>
                                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                            </div>
                                            <p className="text-xs font-bold text-slate-500">{location || 'Ratnagiri Orchards'}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-emerald-600" />
                                </div>

                                {/* Action Console */}
                                <div className="mt-auto space-y-4">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center bg-slate-100 rounded-2xl p-1 shrink-0">
                                            <button
                                                onClick={() => handleQuantityChange('dec')}
                                                className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-white transition font-black text-xl text-slate-600"
                                            >
                                                -
                                            </button>
                                            <span className="w-12 text-center font-black text-lg text-slate-900">{quantity}</span>
                                            <button
                                                onClick={() => handleQuantityChange('inc')}
                                                className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-white transition font-black text-xl text-slate-600"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <Button
                                            variant={isAdded ? "success" : "secondary"}
                                            className={`flex-1 rounded-2xl py-4 h-14 font-black transition-all ${isAdded ? 'bg-emerald-500 text-white' : ''}`}
                                            onClick={handleAddToCart}
                                        >
                                            {isAdded ? <Check className="w-6 h-6" /> : "Add to Bag"}
                                        </Button>
                                    </div>
                                    <Button
                                        className="w-full rounded-2xl py-5 h-16 font-black text-lg shadow-2xl shadow-emerald-200"
                                        onClick={() => navigate(`/book/${id}`, { state: { quantity } })}
                                    >
                                        Buy Instant • ₹{price * quantity}
                                    </Button>
                                </div>

                                <div className="flex items-center justify-center gap-8 mt-10">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> Secure
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        <Truck className="w-4 h-4 text-emerald-500" /> Fast
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        <Leaf className="w-4 h-4 text-emerald-500" /> Pure
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetails;
