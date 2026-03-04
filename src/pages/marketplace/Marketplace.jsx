import React, { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    ChevronDown,
    AlertCircle,
    Loader2,
    RefreshCcw,
    Tag,
    ShoppingBag,
    Star
} from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';

const Marketplace = () => {
    // --- State ---
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filters & Sorting
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [priceRange, setPriceRange] = useState(2000);
    const [sortBy, setSortBy] = useState('newest');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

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
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('http://localhost:5000/api/products');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const json = await response.json();
            // API returns { success: true, count: N, data: [...] }
            const productsArray = json.data || json;
            setProducts(Array.isArray(productsArray) ? productsArray : []);
        } catch (e) {
            console.error("Failed to fetch products:", e);
            setError("Failed to load products. Please check your connection and try again.");
        } finally {
            setLoading(false);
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
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
            {/* Hero / Search Header */}
            <div
                className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #14532d 0%, #166534 40%, #15803d 100%)' }}
            >
                {/* decorative circles */}
                <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10 bg-green-300 pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 bg-emerald-200 pointer-events-none" />

                <div className="relative max-w-7xl mx-auto">
                    <p className="text-green-300 text-sm font-semibold uppercase tracking-widest mb-3">Farm2Food Marketplace</p>
                    <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                        Fresh From Farm to You
                    </h1>
                    <p className="text-green-100 max-w-2xl text-lg mb-10">
                        Discover top quality, locally sourced produce directly from verified farmers. Honest prices, fresh delivery.
                    </p>
                    {/* Search Bar */}
                    <div className="relative max-w-3xl">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search for tomatoes, mangoes, grains..."
                            className="block w-full pl-14 pr-5 py-4 rounded-2xl text-gray-900 text-lg bg-white shadow-xl focus:outline-none focus:ring-4 focus:ring-green-400/40 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Stats strip */}
                    <div className="flex flex-wrap gap-6 mt-8">
                        {[
                            { label: 'Products', value: products.length },
                            { label: 'Categories', value: categories.length - 1 },
                            { label: 'Verified Farmers', value: '50+' },
                        ].map(stat => (
                            <div key={stat.label} className="text-green-100">
                                <span className="text-2xl font-bold text-white mr-2">{stat.value}</span>
                                {stat.label}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">

                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    {/* Mobile filter toggle */}
                    <div className="lg:hidden mb-4">
                        <button
                            className="w-full flex items-center justify-between bg-white border border-gray-200 px-5 py-3 rounded-xl font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition"
                            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                        >
                            <span className="flex items-center gap-2">
                                <Filter className="w-4 h-4 text-green-600" />
                                Filters &amp; Sorting
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMobileFiltersOpen ? 'rotate-180' : ''}`} />
                        </button>
                    </div>

                    <div className={`space-y-6 ${isMobileFiltersOpen ? 'block' : 'hidden'} lg:block`}>
                        {/* Category Filter */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Tag className="w-4 h-4 text-green-600" />
                                Categories
                            </h3>
                            <div className="space-y-1">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`flex items-center justify-between w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${selectedCategory === cat
                                                ? 'bg-green-600 text-white shadow-sm'
                                                : 'text-gray-600 hover:bg-green-50 hover:text-green-800'
                                            }`}
                                    >
                                        <span>{cat}</span>
                                        {selectedCategory === cat && (
                                            <span className="w-2 h-2 rounded-full bg-white/60 ml-2" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range Filter */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">
                                Max Price
                            </h3>
                            <p className="text-2xl font-bold text-green-600 mb-4">₹{priceRange}</p>
                            <input
                                type="range"
                                min="10"
                                max="2000"
                                step="10"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-green-600"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-2">
                                <span>₹10</span>
                                <span>₹2000+</span>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-100">
                        <p className="text-gray-600 font-medium">
                            Showing <span className="text-green-700 font-bold">{filteredProducts.length}</span> products
                        </p>
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <label htmlFor="sort" className="text-sm text-gray-500 whitespace-nowrap">Sort by:</label>
                            <select
                                id="sort"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="flex-1 sm:flex-none border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 bg-gray-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-400"
                            >
                                {sortingOptions.map(opt => (
                                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                                ))}
                            </select>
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
        </div>
    );
};

export default Marketplace;
