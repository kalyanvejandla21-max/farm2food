import React, { useState } from 'react';
import {
    MapPin,
    Calendar,
    Truck,
    Star,
    ShoppingBag,
    Check
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Card from '../common/Card';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    const {
        _id,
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
    } = product;

    const handleAddToCart = () => {
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    // Category-based fallback images when no image is provided
    const categoryFallbacks = {
        'Vegetables': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400',
        'Fruits': 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=400',
        'Grains': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400',
        'Dairy': 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=400',
        'default': 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
    };
    const displayImage = image || categoryFallbacks[category] || categoryFallbacks['default'];
    const displayLocation = location || farmer?.location || 'India';

    return (
        <div className="flex flex-col h-full bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-500 overflow-hidden group">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={displayImage}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Glass Overlays */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <div className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-white/20 text-[10px] font-black text-emerald-700 uppercase tracking-widest">
                        {category}
                    </div>
                </div>

                <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                    {qualityBadge && (
                        <div className={`px-3 py-1 rounded-full backdrop-blur-md shadow-sm border border-white/20 text-[10px] font-black uppercase tracking-widest ${qualityBadge === 'Organic' ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white'
                            }`}>
                            {qualityBadge}
                        </div>
                    )}
                    {stock <= 5 && stock > 0 && (
                        <div className="bg-rose-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter animate-pulse shadow-lg shadow-rose-500/30">
                            Low Stock
                        </div>
                    )}
                </div>
            </div>

            {/* Content Body */}
            <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                            <MapPin className="w-3 h-3 text-slate-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{displayLocation}</span>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
                        {name}
                    </h3>
                    <div className="flex items-center justify-between mt-1">
                        <p className="text-sm text-slate-500 font-medium">
                            By <span className="text-slate-900 font-bold">{farmer?.name || farmer || 'Local Farm'}</span>
                        </p>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${stock > 50 ? 'bg-slate-50 text-slate-400' : 'bg-amber-50 text-amber-600'}`}>
                            {stock} {unit} left
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-4 py-4 border-y border-slate-50 mb-6 font-bold text-slate-600">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs">{new Date(harvestDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                    </div>
                    <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
                        <Truck className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs">{deliveryEstimate || 'Express'}</span>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="mt-auto">
                    <div className="flex items-end justify-between mb-6">
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Price per {unit}</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-black text-slate-900">₹{price}</span>
                                <span className="text-slate-400 font-bold text-sm">/ {unit}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center gap-1 text-emerald-500 mb-1">
                                <Star className="w-3 h-3 fill-current" />
                                <span className="text-xs font-black">4.9</span>
                            </div>
                            <p className="text-[10px] font-bold text-slate-300 uppercase">Trusted</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <Button
                            variant={isAdded ? "success" : "secondary"}
                            className={`py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${isAdded ? 'bg-emerald-500 text-white border-emerald-500' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                            onClick={handleAddToCart}
                        >
                            {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                            {isAdded ? 'Added' : 'Cart'}
                        </Button>
                        <Link to={`/product/${_id}`} className="w-full">
                            <Button variant="primary" className="w-full h-full py-4 rounded-2xl bg-[#0a2e1f] hover:bg-emerald-900 text-white font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-emerald-900/20">
                                Details
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
