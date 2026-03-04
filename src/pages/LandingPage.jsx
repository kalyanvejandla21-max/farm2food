import { useState, useEffect } from 'react';
import {
    Search,
    ArrowRight,
    ShoppingBag,
    Leaf
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { productAPI } from '../services/api';

const CATEGORIES = ["All", "Vegetables", "Fruits", "Grains", "Dairy", "Organic Specials"];

// ─── Static fallback products shown when API is unavailable ───────────────────
const FALLBACK_PRODUCTS = [
    // Vegetables
    {
        _id: 'v1',
        name: 'Fresh Tomatoes',
        category: 'Vegetables',
        price: 35,
        unit: 'kg',
        stock: 200,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '1-2 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'v2',
        name: 'Green Spinach',
        category: 'Vegetables',
        price: 20,
        unit: 'bunch',
        stock: 150,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '1 Day',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'v3',
        name: 'Fresh Carrots',
        category: 'Vegetables',
        price: 40,
        unit: 'kg',
        stock: 100,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Premium',
        deliveryEstimate: '2-3 Days',
        location: 'Pune, Maharashtra',
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Pune', verified: true },
    },
    {
        _id: 'v4',
        name: 'Cauliflower',
        category: 'Vegetables',
        price: 55,
        unit: 'piece',
        stock: 80,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Standard',
        deliveryEstimate: '1-2 Days',
        location: 'Pune, Maharashtra',
        image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Pune', verified: false },
    },
    {
        _id: 'v5',
        name: 'Green Capsicum',
        category: 'Vegetables',
        price: 60,
        unit: 'kg',
        stock: 120,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '1-2 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'v6',
        name: 'Brinjal (Eggplant)',
        category: 'Vegetables',
        price: 30,
        unit: 'kg',
        stock: 90,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Standard',
        deliveryEstimate: '2-3 Days',
        location: 'Pune, Maharashtra',
        image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Pune', verified: false },
    },

    // Fruits
    {
        _id: 'f1',
        name: 'Alphonso Mangoes',
        category: 'Fruits',
        price: 350,
        unit: 'dozen',
        stock: 60,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Premium',
        deliveryEstimate: '2-3 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'f2',
        name: 'Fresh Bananas',
        category: 'Fruits',
        price: 45,
        unit: 'dozen',
        stock: 200,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '1 Day',
        location: 'Pune, Maharashtra',
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Pune', verified: true },
    },
    {
        _id: 'f3',
        name: 'Watermelon',
        category: 'Fruits',
        price: 25,
        unit: 'kg',
        stock: 50,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Standard',
        deliveryEstimate: '1-2 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'f4',
        name: 'Red Apples',
        category: 'Fruits',
        price: 180,
        unit: 'kg',
        stock: 75,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Premium',
        deliveryEstimate: '2-3 Days',
        location: 'Himachal Pradesh',
        image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Himachal Pradesh', verified: true },
    },
    {
        _id: 'f5',
        name: 'Sweet Grapes',
        category: 'Fruits',
        price: 120,
        unit: 'kg',
        stock: 85,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '1-2 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'f6',
        name: 'Pomegranate',
        category: 'Fruits',
        price: 200,
        unit: 'kg',
        stock: 40,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Premium',
        deliveryEstimate: '1-2 Days',
        location: 'Pune, Maharashtra',
        image: 'https://images.unsplash.com/photo-1508421883558-44e9e50cf27e?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Pune', verified: false },
    },

    // Grains
    {
        _id: 'g1',
        name: 'Basmati Rice',
        category: 'Grains',
        price: 95,
        unit: 'kg',
        stock: 500,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Premium',
        deliveryEstimate: '3-4 Days',
        location: 'Punjab',
        image: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9e917?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Punjab', verified: true },
    },
    {
        _id: 'g2',
        name: 'Whole Wheat',
        category: 'Grains',
        price: 40,
        unit: 'kg',
        stock: 800,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '3-4 Days',
        location: 'Punjab',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Punjab', verified: true },
    },
    {
        _id: 'g3',
        name: 'Yellow Toor Dal',
        category: 'Grains',
        price: 130,
        unit: 'kg',
        stock: 300,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Standard',
        deliveryEstimate: '3-5 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: false },
    },
    {
        _id: 'g4',
        name: 'Jowar (Sorghum)',
        category: 'Grains',
        price: 55,
        unit: 'kg',
        stock: 250,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '3-4 Days',
        location: 'Pune, Maharashtra',
        image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Pune', verified: true },
    },
    {
        _id: 'g5',
        name: 'Black Chickpeas',
        category: 'Grains',
        price: 110,
        unit: 'kg',
        stock: 180,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Standard',
        deliveryEstimate: '3-5 Days',
        location: 'Nashik, Maharashtra',
        image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Ravi Sharma', location: 'Nashik', verified: true },
    },
    {
        _id: 'g6',
        name: 'Pearl Millet (Bajra)',
        category: 'Grains',
        price: 35,
        unit: 'kg',
        stock: 400,
        harvestDate: new Date().toISOString(),
        qualityBadge: 'Organic',
        deliveryEstimate: '3-4 Days',
        location: 'Rajasthan',
        image: 'https://images.unsplash.com/photo-1634467524884-897d0af5e104?auto=format&fit=crop&q=80&w=600',
        farmer: { name: 'Priya Patel', location: 'Rajasthan', verified: false },
    },
];

const LandingPage = () => {
    const [products, setProducts] = useState(FALLBACK_PRODUCTS);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await productAPI.getAll();
                if (response.data.success && response.data.data.length > 0) {
                    setProducts(response.data.data);
                }
                // If API returns empty array or fails, keep the fallback products
            } catch (error) {
                console.warn('API unavailable, showing demo products:', error.message);
                // Fallback products are already set as default state
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "All" ||
            (activeCategory === "Organic Specials" && p.qualityBadge === "Organic") ||
            (p.category === activeCategory);
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <Navbar />

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative bg-white pt-20 pb-32 overflow-hidden border-b border-neutral-100">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-50 -skew-x-12 translate-x-1/2"></div>

                    <div className="container mx-auto px-4 relative">
                        <div className="max-w-3xl">
                            <Badge variant="primary" className="mb-6">
                                <Leaf className="w-3.5 h-3.5 mr-1" />
                                Direct from the fields to you
                            </Badge>
                            <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 leading-[1.1] mb-6">
                                Fresh Farm Food,<br />
                                <span className="text-primary-600">No Middlemen.</span>
                            </h1>
                            <p className="text-xl text-neutral-600 mb-10 max-w-xl leading-relaxed">
                                Connect directly with local farmers and buy high-quality produce at fair prices.
                                Transparent tracking, trusted farmers, and honest food.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button size="lg" className="rounded-full shadow-lg shadow-primary-200">
                                    Shop Now
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                                <Button variant="secondary" size="lg" className="rounded-full">
                                    Become a Farmer
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Floating stats card */}
                    <div className="hidden lg:block absolute top-1/4 right-20 transform animate-bounce duration-[3000ms]">
                        <div className="bg-white p-4 rounded-2xl shadow-premium border border-neutral-50 flex items-center gap-3">
                            <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center text-accent-600 font-bold">₹</div>
                            <div>
                                <p className="text-xs text-neutral-400 font-bold uppercase">Average Savings</p>
                                <p className="text-lg font-bold text-neutral-900">15% Lower</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Category Strip */}
                <section className="py-8 bg-white border-b border-neutral-100">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                            {/* Search */}
                            <div className="relative w-full sm:flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                <input
                                    type="text"
                                    placeholder="Search vegetables, fruits, grains..."
                                    className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all text-neutral-800"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Category Filters */}
                            <div className="flex overflow-x-auto w-full sm:w-auto gap-2 pb-1 no-scrollbar">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`whitespace-nowrap px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${activeCategory === cat
                                            ? 'bg-primary-600 text-white shadow-md'
                                            : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Product Showcase */}
                <section className="py-12">
                    <div className="container mx-auto px-4">
                        <div className="flex justify-between items-end mb-10">
                            <div>
                                <h2 className="text-3xl font-bold text-neutral-900">
                                    {activeCategory === 'All' ? 'Fresh Marketplace' : activeCategory}
                                </h2>
                                <p className="text-neutral-500 mt-2">
                                    {filteredProducts.length} verified products from local farmers
                                </p>
                            </div>
                            <div className="hidden sm:flex items-center gap-2 text-sm font-semibold text-primary-600 cursor-pointer hover:underline underline-offset-4">
                                View all items
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {[...Array(8)].map((_, i) => (
                                    <div key={i} className="rounded-2xl bg-white border border-neutral-100 overflow-hidden animate-pulse">
                                        <div className="aspect-square bg-neutral-200" />
                                        <div className="p-5 space-y-3">
                                            <div className="h-4 bg-neutral-200 rounded w-3/4" />
                                            <div className="h-3 bg-neutral-100 rounded w-1/2" />
                                            <div className="h-6 bg-neutral-200 rounded w-1/3 mt-4" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="py-24 flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mb-6">
                                    <ShoppingBag className="w-10 h-10 text-neutral-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-900 mb-2">No products found</h3>
                                <p className="text-neutral-500 max-w-sm mb-8">
                                    We couldn't find any products matching your search or selected filters.
                                </p>
                                <Button variant="outline" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}>
                                    Clear all filters
                                </Button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Category Highlight Banners */}
                <section className="py-12 bg-white border-t border-neutral-100">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl font-bold text-neutral-900 mb-8">Shop by Category</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Vegetables */}
                            <button
                                onClick={() => setActiveCategory('Vegetables')}
                                className="group relative overflow-hidden rounded-2xl h-48 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800"
                                    alt="Vegetables"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-900/20 to-transparent" />
                                <div className="absolute bottom-4 left-5 text-left">
                                    <p className="text-white/70 text-xs uppercase tracking-widest font-medium">Fresh Picks</p>
                                    <h3 className="text-white text-2xl font-bold">Vegetables</h3>
                                </div>
                            </button>
                            {/* Fruits */}
                            <button
                                onClick={() => setActiveCategory('Fruits')}
                                className="group relative overflow-hidden rounded-2xl h-48 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=800"
                                    alt="Fruits"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 via-orange-900/20 to-transparent" />
                                <div className="absolute bottom-4 left-5 text-left">
                                    <p className="text-white/70 text-xs uppercase tracking-widest font-medium">Seasonal</p>
                                    <h3 className="text-white text-2xl font-bold">Fruits</h3>
                                </div>
                            </button>
                            {/* Grains */}
                            <button
                                onClick={() => setActiveCategory('Grains')}
                                className="group relative overflow-hidden rounded-2xl h-48 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800"
                                    alt="Grains"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/80 via-yellow-900/20 to-transparent" />
                                <div className="absolute bottom-4 left-5 text-left">
                                    <p className="text-white/70 text-xs uppercase tracking-widest font-medium">Staple</p>
                                    <h3 className="text-white text-2xl font-bold">Grains</h3>
                                </div>
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default LandingPage;
