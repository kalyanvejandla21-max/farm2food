import React from 'react';
import {
    MapPin,
    Calendar,
    Truck,
    Package,
    CheckCircle2,
    ShoppingBag,
    Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Card from '../common/Card';

const ProductCard = ({ product }) => {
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

    // Quality badge color mapping
    const qualityMap = {
        'Standard': 'success',
        'Premium': 'accent',
        'Organic': 'primary'
    };


    return (
        <Card className="flex flex-col h-full group">
            {/* Product Image & Badges */}
            <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-neutral-50 border border-neutral-100">
                <img
                    src={displayImage}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Quality Badge */}
                <div className="absolute top-3 left-3">
                    <Badge variant={qualityMap[qualityBadge] || 'neutral'}>
                        {qualityBadge || 'Standard'}
                    </Badge>
                </div>

                {/* Trusted Farmer Logo - Defaulting to true for verified farmers */}
                {farmer?.verified && (
                    <div className="absolute top-3 right-3">
                        <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm" title="Trusted Farmer">
                            <CheckCircle2 className="w-5 h-5 text-primary-500" />
                        </div>
                    </div>
                )}

                {/* Stock Badge */}
                <div className="absolute bottom-3 left-3">
                    <Badge variant={stock > 0 ? 'outline' : 'danger'} className="bg-white/80 backdrop-blur-sm border-none">
                        {stock > 0 ? `${stock} ${unit} Available` : 'Out of Stock'}
                    </Badge>
                </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 flex flex-col">
                <div className="mb-2">
                    <h3 className="text-lg font-bold text-neutral-900 leading-tight group-hover:text-primary-600 transition-colors">
                        {name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm text-neutral-500 mt-1">
                        <span className="font-medium text-neutral-700">{farmer?.name || farmer || 'Local Farmer'}</span>
                        <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                        <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{displayLocation}</span>
                        </div>
                    </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 py-3 border-y border-neutral-50 mb-4">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                        <div>
                            <p className="font-medium text-neutral-700">Harvested</p>
                            <p>{new Date(harvestDate).toLocaleDateString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <Truck className="w-3.5 h-3.5 text-neutral-400" />
                        <div>
                            <p className="font-medium text-neutral-700">Delivery</p>
                            <p>{deliveryEstimate}</p>
                        </div>
                    </div>
                </div>

                {/* Price & Actions */}
                <div className="mt-auto space-y-3">
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-sm text-neutral-500">Price</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-neutral-900">₹{price}</span>
                                <span className="text-neutral-500 text-sm">/ {unit}</span>
                            </div>
                        </div>

                        {/* Simple price comparison hint if applicable */}
                        <div className="hidden sm:block text-right">
                            <p className="text-[10px] text-neutral-400 uppercase tracking-widest leading-none mb-1">Retail Match</p>
                            <p className="text-xs font-semibold text-accent-600">Best Price</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <Button variant="secondary" className="px-2" size="sm">
                            <ShoppingBag className="w-4 h-4 mr-2 hidden sm:block" />
                            Add to Cart
                        </Button>
                        <Link to={`/product/${_id}`} className="w-full">
                            <Button variant="primary" className="w-full px-2" size="sm">
                                View Details
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default ProductCard;
