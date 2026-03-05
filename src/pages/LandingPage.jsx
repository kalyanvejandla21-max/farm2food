import { useState, useEffect } from 'react';
import {
    Search,
    ArrowRight,
    ShoppingBag,
    Leaf,
    Globe,
    ShieldCheck,
    Users,
    Zap,
    HeartHandshake,
    LandPlot,
    Truck,
    CheckCircle2,
    HelpCircle,
    FileText,
    Target,
    Tag
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { MOCK_PRODUCTS_LIST } from '../data/mockData';
import indianFarmerImg from '../assets/indian_farmer.png';

const CATEGORIES = ["All", "Vegetables", "Fruits", "Grains", "Dairy", "Organic Specials"];

const LandingPage = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState(MOCK_PRODUCTS_LIST);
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
            } catch (error) {
                console.warn('API unavailable, showing demo products:', error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();

        // Handle hash navigation for external links (e.g., from Marketplace back to /#about)
        if (window.location.hash) {
            const id = window.location.hash.substring(1);
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 500); // Give it time to mount and render
        }
    }, [window.location.hash]);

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
                <section className="relative bg-white pt-24 pb-32 overflow-hidden border-b border-slate-50">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-[120px] -mr-64 -mt-64" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-50 rounded-full blur-[100px] -ml-40 -mb-40" />

                    <div className="container mx-auto px-4 relative">
                        <div className="max-w-4xl">
                            <Badge variant="primary" className="mb-8 px-4 py-1.5 rounded-full bg-emerald-100/50 text-emerald-700 animate-in fade-in slide-in-from-left-4 duration-700">
                                <Leaf className="w-4 h-4 mr-2" />
                                <span className="text-xs font-black uppercase tracking-widest leading-none">The Future of Farm-to-Table</span>
                            </Badge>
                            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                Fresh Harvests,<br />
                                <span className="text-emerald-600">Zero Middlemen.</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl leading-relaxed font-medium">
                                Empowering local farmers through direct commerce. We build trust between soil and soul.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-6">
                                <Button
                                    size="lg"
                                    className="rounded-[2rem] px-10 h-16 shadow-2xl shadow-emerald-200 text-lg font-black"
                                    onClick={() => navigate('/marketplace')}
                                >
                                    Explore Harvests
                                    <ArrowRight className="ml-3 w-6 h-6" />
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="rounded-[2rem] px-10 h-16 text-lg font-black transition-all hover:bg-slate-100"
                                    onClick={() => navigate('/join')}
                                >
                                    Become a Farmer
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="hidden lg:block absolute top-[25%] right-[10%] w-72 h-80 rounded-[3rem] overflow-hidden rotate-6 shadow-2xl border-8 border-white animate-in zoom-in duration-1000">
                        <img src={indianFarmerImg} className="w-full h-full object-cover font-bold text-slate-400 p-8 text-center" alt="Indian Farmer" />
                    </div>
                </section>

                {/* About Project & SDGs Section */}
                <section id="about" className="py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-2xl text-emerald-600">
                                    <Target className="w-5 h-5" />
                                    <span className="text-xs font-black uppercase tracking-widest">Our Mission</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                    More than just a market. <br />
                                    A <span className="text-emerald-600 underline decoration-emerald-100 underline-offset-8">Movement</span> for Earth.
                                </h2>
                                <p className="text-lg text-slate-500 leading-relaxed font-medium">
                                    Our platform is built to solve the fragmentation in agricultural supply chains. By connecting you directly with farmers, we ensure better prices for them and fresher produce for you.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                                    <div className="p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-lg font-black text-slate-900 mb-2">Sustainable Impact</h4>
                                        <p className="text-sm text-slate-500 leading-relaxed">Reducing carbon footprint by shortening the distance food travels from farm to plate.</p>
                                    </div>
                                    <div className="p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
                                            <HeartHandshake className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-lg font-black text-slate-900 mb-2">Fair Trade</h4>
                                        <p className="text-sm text-slate-500 leading-relaxed">Ensuring farmers keep 90% of the market value of their hard-earned harvests.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#111827] rounded-[4rem] p-10 md:p-16 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-32 -mt-32" />
                                <div className="relative z-10">
                                    <h3 className="text-3xl font-black mb-10 flex items-center gap-3">
                                        <span className="text-emerald-500">#</span> Sustainable Goals
                                    </h3>
                                    <div className="space-y-10">
                                        {[
                                            { id: "02", title: "Zero Hunger", desc: "Supporting small-scale farmers to ensure food security for local communities.", color: "bg-emerald-500" },
                                            { id: "08", title: "Decent Work", desc: "Creating sustainable economic growth for rural agrarian workers.", color: "bg-amber-500" },
                                            { id: "12", title: "Responsible Production", desc: "Tracking production protocols to ensure sustainable agricultural practices.", color: "bg-indigo-500" }
                                        ].map((sdg) => (
                                            <div key={sdg.id} className="flex gap-6 group">
                                                <div className={`w-14 h-14 shrink-0 rounded-2xl ${sdg.color} flex items-center justify-center text-2xl font-black`}>
                                                    {sdg.id}
                                                </div>
                                                <div>
                                                    <h4 className="text-xl font-black mb-2">{sdg.title}</h4>
                                                    <p className="text-slate-400 font-medium leading-relaxed">{sdg.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="py-24 bg-[#f8fafb]">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                            <Badge className="bg-emerald-100 text-emerald-700 font-black px-6 py-2 rounded-2xl mb-4">The Process</Badge>
                            <h2 className="text-5xl font-black text-slate-900">Seamless Connection</h2>
                            <p className="text-lg text-slate-500 font-medium leading-relaxed">Whether you're growing it or craving it, we've simplified the journey.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Farmer Path */}
                            <div className="space-y-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-emerald-600 shadow-sm border border-slate-100">
                                        <LandPlot className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 italic">Farmer's Protocol</h3>
                                </div>
                                {[
                                    { step: "01", title: "List Your Harvest", desc: "Details on variety, harvest date, and production methods.", icon: FileText },
                                    { step: "02", title: "Set Your Price", desc: "You control the value. No hidden commissions or predatory pricing.", icon: Tag },
                                    { step: "03", title: "Direct Fulfillment", desc: "Ship to buyers using our integrated transport system or your own.", icon: Truck }
                                ].map((step) => (
                                    <div key={step.step} className="flex gap-6 items-start relative pb-10">
                                        <div className="w-8 h-8 shrink-0 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-black z-10">
                                            {step.step}
                                        </div>
                                        {step.step !== "03" && <div className="absolute left-4 top-8 bottom-0 w-px bg-slate-200" />}
                                        <div className="p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm flex-1 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                            <step.icon className="w-6 h-6 text-emerald-500 mb-4" />
                                            <h4 className="text-lg font-black text-slate-900">{step.title}</h4>
                                            <p className="text-sm text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Consumer Path */}
                            <div className="space-y-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-emerald-600 shadow-sm border border-slate-100">
                                        <ShoppingBag className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 italic">User's Journey</h3>
                                </div>
                                {[
                                    { step: "01", title: "Discover Farm Fresh", desc: "Browse harvests while viewing farmer profiles and field details.", icon: Search },
                                    { step: "02", title: "Book Instant", desc: "Secure your portion directly. Pay via COD or secure gateway.", icon: Zap },
                                    { step: "03", title: "Trace & Enjoy", desc: "Track your delivery from the specific farm coordinates to your home.", icon: CheckCircle2 }
                                ].map((step) => (
                                    <div key={step.step} className="flex gap-6 items-start relative pb-10">
                                        <div className="w-8 h-8 shrink-0 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-black z-10">
                                            {step.step}
                                        </div>
                                        {step.step !== "03" && <div className="absolute left-4 top-8 bottom-0 w-px bg-slate-200" />}
                                        <div className="p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm flex-1 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                            <step.icon className="w-6 h-6 text-emerald-500 mb-4" />
                                            <h4 className="text-lg font-black text-slate-900">{step.title}</h4>
                                            <p className="text-sm text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Protocols and Security Section */}
                <section id="protocols" className="py-24 bg-white overflow-hidden relative">
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div className="relative">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-6 pt-12">
                                        <div className="aspect-square bg-emerald-50 rounded-[2.5rem] p-8 flex flex-col justify-end">
                                            <ShieldCheck className="w-12 h-12 text-emerald-600 mb-4" />
                                            <h4 className="text-xl font-black text-slate-900 leading-tight">Verified <br /> Harvests</h4>
                                        </div>
                                        <div className="aspect-square bg-slate-900 rounded-[2.5rem] p-8 flex flex-col justify-end text-white relative overflow-hidden">
                                            <div className="absolute top-4 right-4 text-emerald-500 font-black">24/7</div>
                                            <Users className="w-12 h-12 text-emerald-500 mb-4" />
                                            <h4 className="text-xl font-black leading-tight">Community <br /> Support</h4>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="aspect-square bg-amber-50 rounded-[2.5rem] p-8 flex flex-col justify-end">
                                            <HelpCircle className="w-12 h-12 text-amber-600 mb-4" />
                                            <h4 className="text-xl font-black text-slate-900 leading-tight">Open <br /> Protocols</h4>
                                        </div>
                                        <div className="aspect-square bg-emerald-600 rounded-[2.5rem] p-8 flex flex-col justify-end text-white">
                                            <HeartHandshake className="w-12 h-12 text-white mb-4" />
                                            <h4 className="text-xl font-black leading-tight">Farmer <br /> Equity</h4>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-emerald-50/50 rounded-full blur-3xl opacity-50" />
                            </div>

                            <div className="space-y-10">
                                <div className="space-y-4">
                                    <h2 className="text-5xl font-black text-slate-900 leading-tight">Safe, Transparent, <br /> and Accountable.</h2>
                                    <p className="text-lg text-slate-500 font-medium leading-relaxed">We protect our community through strict verification protocols that ensure every basket of produce meets the Farm2Food quality standard.</p>
                                </div>

                                <div className="space-y-8">
                                    <div className="flex gap-6 group">
                                        <div className="w-16 h-16 shrink-0 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                                            <CheckCircle2 className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900 mb-2">Farmer Protocol</h4>
                                            <p className="text-slate-500 font-medium leading-relaxed">Mandatory harvest data entry including pest management details and soil health indicators.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-6 group">
                                        <div className="w-16 h-16 shrink-0 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                                            <Users className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900 mb-2">User Rights</h4>
                                            <p className="text-slate-500 font-medium leading-relaxed">Full refund guarantee if produce doesn't match the quality badge described in the listing.</p>
                                        </div>
                                    </div>
                                </div>

                                <Button variant="outline" className="rounded-2xl px-8 h-14 border-slate-200 hover:border-emerald-500 font-black">
                                    Read Full Protocols
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Marketplace Search Strip */}
                <section id="marketplace" className="py-12 bg-white border-y border-slate-50 sticky top-16 z-30 shadow-xl shadow-slate-100/20">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            {/* Search */}
                            <div className="relative flex-1 group">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Looking for something specific? (Tomatoes, Rice, Organic...)"
                                    className="w-full bg-slate-50 border-none rounded-[2rem] py-5 pl-16 pr-6 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-slate-900 font-bold"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Category Filters */}
                            <div className="flex overflow-x-auto w-full md:w-auto gap-3 pb-2 no-scrollbar">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`whitespace-nowrap px-6 py-4 rounded-[1.5rem] font-black text-sm transition-all border-2 ${activeCategory === cat
                                            ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                                            : 'bg-white text-slate-400 border-slate-100 hover:border-emerald-500 hover:text-emerald-600'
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
