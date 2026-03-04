import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    ChevronLeft,
    ShoppingBag,
    MapPin,
    Calendar,
    Truck,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ShieldCheck,
    Leaf,
    User
} from 'lucide-react';
import { productAPI } from '../../services/api';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const { data } = await productAPI.getById(id);
                if (data.success) {
                    setProduct(data.data);
                } else {
                    setError('Product not found');
                }
            } catch (err) {
                console.error('Error fetching product:', err);
                setError('Failed to fetch product details. Please try again later.');
            } finally {
                setLoading(false);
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

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-12 h-12 text-green-600 animate-spin mb-4" />
                    <p className="text-neutral-600 font-medium">Loading product details...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-sm text-center">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-neutral-900 mb-2">Oops!</h2>
                    <p className="text-neutral-600 mb-8">{error || 'Product not found'}</p>
                    <button
                        onClick={() => navigate('/marketplace')}
                        className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition"
                    >
                        Back to Marketplace
                    </button>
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

    // Quality badge colors
    const badgeColors = {
        'Organic': 'bg-green-100 text-green-700',
        'Premium': 'bg-amber-100 text-amber-700',
        'Standard': 'bg-blue-100 text-blue-700',
    };

    return (
        <div className="min-h-screen bg-neutral-50 pt-24 pb-16 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Breadcrumbs / Back button */}
                <button
                    onClick={() => navigate('/marketplace')}
                    className="flex items-center gap-2 text-neutral-500 hover:text-green-600 transition mb-8 font-medium group"
                >
                    <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Marketplace
                </button>

                <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-neutral-100">
                    <div className="flex flex-col lg:flex-row">

                        {/* Image Section */}
                        <div className="w-full lg:w-1/2 p-4 md:p-8">
                            <div className="aspect-square rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100 relative group">
                                <img
                                    src={image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200'}
                                    alt={name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className={`absolute top-6 left-6 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${badgeColors[qualityBadge] || 'bg-neutral-100 text-neutral-600'}`}>
                                    {qualityBadge}
                                </div>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="w-full lg:w-1/2 p-6 md:p-8 lg:pl-0 flex flex-col">
                            <div className="mb-2">
                                <span className="text-green-600 text-sm font-bold uppercase tracking-widest">{category}</span>
                                <h1 className="text-3xl md:text-4xl font-black text-neutral-900 mt-1 mb-4">{name}</h1>
                            </div>

                            <div className="flex items-center gap-2 mb-6">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-black text-neutral-900">₹{price}</span>
                                    <span className="text-neutral-500 font-medium">/ {unit}</span>
                                </div>
                                <div className="ml-auto">
                                    <div className={`px-4 py-1.5 rounded-full text-sm font-bold ${stock > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                        {stock > 0 ? `${stock} ${unit} in stock` : 'Out of Stock'}
                                    </div>
                                </div>
                            </div>

                            <p className="text-neutral-600 leading-relaxed mb-8 text-lg">
                                {description || `High-quality ${name.toLowerCase()} harvested fresh from the fields of ${location || 'local farms'}. Our produce is grown with care and delivered directly to your doorstep to ensure maximum freshness and nutritional value.`}
                            </p>

                            {/* Features Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-neutral-500 font-bold uppercase tracking-tighter">Harvested On</p>
                                        <p className="text-sm font-bold text-neutral-900">{new Date(harvestDate).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Truck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-neutral-500 font-bold uppercase tracking-tighter">Delivery</p>
                                        <p className="text-sm font-bold text-neutral-900">{deliveryEstimate}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Farmer Section */}
                            <div className="mb-8 p-6 rounded-3xl border border-neutral-100 bg-neutral-50/50">
                                <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-4">Farmer Details</h3>
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-green-600 border border-neutral-100">
                                        <User className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-black text-neutral-900 text-lg">{farmer?.name || 'Local Farmer'}</p>
                                            {farmer?.verified && (
                                                <div className="text-green-600" title="Verified Farmer">
                                                    <CheckCircle2 className="w-5 h-5" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-neutral-500">
                                            <MapPin className="w-4 h-4" />
                                            <span className="text-sm font-medium">{location || farmer?.location || 'Maharashtra, India'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Area */}
                            <div className="mt-auto">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex items-center bg-neutral-100 rounded-xl p-1 w-full sm:w-auto self-start">
                                        <button
                                            onClick={() => handleQuantityChange('dec')}
                                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition font-bold text-xl"
                                        >
                                            -
                                        </button>
                                        <span className="w-12 text-center font-black text-lg">{quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange('inc')}
                                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition font-bold text-xl"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-black py-4 px-8 rounded-2xl shadow-lg shadow-green-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-lg">
                                        <ShoppingBag className="w-6 h-6" />
                                        Add to Cart • ₹{price * quantity}
                                    </button>
                                </div>

                                <div className="flex items-center justify-center gap-6 mt-6">
                                    <div className="flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-widest">
                                        <ShieldCheck className="w-4 h-4 text-green-500" />
                                        Secure Transaction
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-widest">
                                        <Leaf className="w-4 h-4 text-green-500" />
                                        Fresh & Eco-friendly
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
