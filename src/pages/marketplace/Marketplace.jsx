import React, { useState, useEffect } from 'react';
import {
    Search,
    AlertCircle,
    Loader2,
    RefreshCcw,
    Tag,
    ChevronDown,
    Star
} from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import { MOCK_PRODUCTS_LIST } from '../../data/mockData';

const Marketplace = () => {
    const navigate = useNavigate();

    // --- State ---
    const [products, setProducts] = useState(MOCK_PRODUCTS_LIST);
    const [filteredProducts, setFilteredProducts] = useState(MOCK_PRODUCTS_LIST);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Auth Check
    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (!userInfo) {
            navigate('/join');
        }
    }, [navigate]);

    // Filters & Sorting
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [priceRange, setPriceRange] = useState(2000);
    const [sortBy, setSortBy] = useState('newest');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
    const [organicOnly, setOrganicOnly] = useState(false);

    // Pagination
    const [visibleCount, setVisibleCount] = useState(12);

    const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Dairy'];

    const sortingOptions = [
        { id: 'newest', label: 'Newest Arrivals' },
        { id: 'price-low-high', label: 'Price: Low to High' },
        { id: 'price-high-low', label: 'Price: High to Low' },
    ];

    // --- Fetch Data ---
    const fetchProducts = async () => {
        try {
            // 1. Get Demo Data from local storage
            const demoProducts = JSON.parse(localStorage.getItem('f2f_demo_products') || '[]');

            // 2. Try fetching from API
            let apiProducts = [];
            try {
                const { data } = await productAPI.getAll();
                if (data.success) apiProducts = data.data;
            } catch (e) {
                console.warn("API check failed, using demo/mock data only.");
            }

            // 3. Merge and deduplicate (by _id)
            const combined = [...demoProducts, ...apiProducts, ...MOCK_PRODUCTS_LIST];
            const uniqueProducts = combined.reduce((acc, current) => {
                const x = acc.find(item => item._id === current._id);
                if (!x) return acc.concat([current]);
                else return acc;
            }, []);

            setProducts(uniqueProducts);
            setFilteredProducts(uniqueProducts);
        } catch (error) {
            console.error('Error in fetchProducts:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // --- Filter & Sort Logic ---
    useEffect(() => {
        let result = [...products];

        if (searchTerm) {
            result = result.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (product.location && product.location.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }

        if (selectedCategory !== 'All') {
            result = result.filter(product => product.category === selectedCategory);
        }

        result = result.filter(product => product.price <= priceRange);

        switch (sortBy) {
            case 'price-low-high':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high-low':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
            default:
                result.sort((a, b) => new Date(b.harvestDate || b.createdAt) - new Date(a.harvestDate || a.createdAt));
                break;
        }

        setFilteredProducts(result);
        setVisibleCount(12);
    }, [products, searchTerm, selectedCategory, priceRange, sortBy]);

    const handleLoadMore = () => setVisibleCount(prev => prev + 12);

    // --- States ---
    if (loading) {
        return (
            <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center">
                <div className="bg-white p-10 rounded-3xl shadow-sm text-center">
                    <Loader2 className="w-14 h-14 text-green-600 animate-spin mx-auto mb-5" />
                    <h2 className="text-xl font-bold text-gray-800 mb-1">Fetching Fresh Produce...</h2>
                    <p className="text-gray-500">Connecting directly to local farms</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center px-4">
                <div className="bg-white p-10 rounded-3xl shadow-sm text-center max-w-md w-full">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-5" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
                    <p className="text-gray-600 mb-8">{error}</p>
                    <button
                        onClick={fetchProducts}
                        className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                    >
                        <RefreshCcw className="w-4 h-4" />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const displayedProducts = filteredProducts.slice(0, visibleCount);

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <Navbar />

            {/* Premium Hero Header */}
            <div className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0a2e1f]">
                {/* Abstract Design Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-green-500/5 blur-3xl pointer-events-none" />

                <div className="relative max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="flex-1">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Live Marketplace
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
                                Freshness <span className="text-emerald-400">Redefined.</span>
                            </h1>
                            <p className="text-gray-400 max-w-xl text-lg leading-relaxed">
                                Join our ecosystem connecting local producers with conscious consumers.
                                Real-time inventory from 50+ verified local farms.
                            </p>
                        </div>

                        <div className="w-full md:w-auto">
                            <div className="grid grid-cols-3 gap-8 md:gap-12">
                                {[
                                    { label: 'Products', value: products.length },
                                    { label: 'Farmers', value: '48' },
                                    { label: 'Orders', value: '1.2k+' },
                                ].map(stat => (
                                    <div key={stat.label}>
                                        <p className="text-3xl font-bold text-white leading-none mb-1">{stat.value}</p>
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Integrated Search Bar */}
                    <div className="mt-12 group">
                        <div className="relative max-w-4xl mx-auto bg-white/5 backdrop-blur-md p-2 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 focus-within:bg-white/10 focus-within:border-emerald-500/30">
                            <div className="flex items-center">
                                <Search className="ml-6 h-6 w-6 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search by product, category, or farm location..."
                                    className="block w-full px-6 py-5 rounded-2xl text-white text-xl bg-transparent border-none focus:ring-0 placeholder-gray-500 transition-all font-medium"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <button className="mr-2 bg-emerald-500 hover:bg-emerald-400 text-[#0a2e1f] font-bold px-8 py-4 rounded-2xl transition-all active:scale-95 flex items-center gap-2">
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 pb-20">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-72 flex-shrink-0">
                        <div className="sticky top-24 space-y-6">
                            {/* Desktop Filters Wrapper */}
                            <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
                                <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                                    <h2 className="text-xl font-black text-slate-900 tracking-tight">Refine By</h2>
                                    <button
                                        onClick={() => {
                                            setSelectedCategory('All');
                                            setPriceRange(2000);
                                            setSearchTerm('');
                                            setOrganicOnly(false);
                                        }}
                                        className="text-[10px] font-black text-emerald-600 hover:text-emerald-700 uppercase tracking-widest px-3 py-1 bg-emerald-50 rounded-lg transition-colors"
                                    >
                                        Reset All
                                    </button>
                                </div>

                                {/* Preferences Section */}
                                <div className="mb-10">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 text-center sm:text-left">Preferences</p>
                                    <button
                                        onClick={() => setOrganicOnly(!organicOnly)}
                                        className={`flex items-center justify-between w-full px-4 py-3 rounded-2xl transition-all border-2 ${organicOnly ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-white border-slate-100 text-slate-600 hover:border-emerald-200'}`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Star className={`w-4 h-4 ${organicOnly ? 'fill-current' : 'text-emerald-500'}`} />
                                            <span className="text-sm font-bold uppercase tracking-tight">Only Organic</span>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${organicOnly ? 'bg-white border-white' : 'border-slate-100'}`}>
                                            {organicOnly && <div className="w-2.5 h-2.5 rounded-full bg-emerald-600" />}
                                        </div>
                                    </button>
                                </div>

                                {/* Category Section */}
                                <div className="mb-10">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Categories</p>
                                    <div className="space-y-2">
                                        {categories.map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(cat)}
                                                className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${selectedCategory === cat
                                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                                    : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                                                    }`}
                                            >
                                                <span>{cat}</span>
                                                {selectedCategory === cat && (
                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Slider Section */}
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Price Range</p>
                                    <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-xs font-bold text-slate-500 uppercase">Max Price</span>
                                            <span className="text-xl font-black text-slate-900">₹{priceRange}</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="10"
                                            max="2000"
                                            step="10"
                                            value={priceRange}
                                            onChange={(e) => setPriceRange(Number(e.target.value))}
                                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                                        />
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold text-slate-400 px-1">
                                        <span>₹10</span>
                                        <span>₹2k+</span>
                                    </div>
                                </div>
                            </div>

                            {/* Promotional Card */}
                            <div className="bg-gradient-to-br from-emerald-600 to-green-700 rounded-[2rem] p-8 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                                <h4 className="text-xl font-bold mb-2 relative z-10">Premium Member?</h4>
                                <p className="text-emerald-100 text-sm mb-6 relative z-10 opacity-80 leading-relaxed">
                                    Get 15% off and priority same-day delivery on all organic produce.
                                </p>
                                <button className="w-full py-3 bg-white text-emerald-900 font-bold rounded-xl text-sm shadow-lg shadow-emerald-900/20 relative z-10 hover:translate-y-[-2px] transition-transform">
                                    Upgrade Now
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 min-w-0">
                        {/* Professional Toolbar */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 bg-white px-8 py-5 rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100">
                            <div className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <p className="text-slate-500 font-bold text-sm">
                                    Total <span className="text-slate-900">{filteredProducts.length}</span> Results Found
                                </p>
                            </div>
                            <div className="flex items-center gap-4 w-full sm:w-auto">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Sort By</span>
                                <div className="relative flex-1 sm:flex-none">
                                    <select
                                        id="sort"
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="appearance-none w-full sm:w-48 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-sm font-bold text-slate-700 cursor-pointer focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 transition-all pr-10"
                                    >
                                        {sortingOptions.map(opt => (
                                            <option key={opt.id} value={opt.id}>{opt.label}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <ChevronDown className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid or Empty / No Products */}
                        {displayedProducts.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {displayedProducts.map(product => (
                                        <ProductCard key={product._id} product={product} />
                                    ))}
                                </div>

                                {/* Load More */}
                                {visibleCount < filteredProducts.length && (
                                    <div className="mt-12 text-center">
                                        <button
                                            onClick={handleLoadMore}
                                            className="inline-flex items-center gap-2 bg-white text-green-700 border-2 border-green-600 px-8 py-3 rounded-2xl font-semibold hover:bg-green-600 hover:text-white transition-all duration-200 shadow-sm"
                                        >
                                            Load More Products
                                        </button>
                                        <p className="text-sm text-gray-400 mt-3">
                                            Showing {displayedProducts.length} of {filteredProducts.length}
                                        </p>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Empty State */
                            <div className="bg-white rounded-3xl shadow-sm p-16 text-center border border-gray-100">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6">
                                    <Search className="w-10 h-10 text-green-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                                <p className="text-gray-500 max-w-sm mx-auto mb-8">
                                    Try adjusting your search term, category, or price range.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setSelectedCategory('All');
                                        setPriceRange(2000);
                                    }}
                                    className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </main>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default Marketplace;
