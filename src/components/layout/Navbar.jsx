import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, Leaf, LogOut } from 'lucide-react';
import Button from '../common/Button';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const { cartCount } = useCart();

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            setUser(JSON.parse(userInfo));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
        navigate('/login');
    };

    const getDashboardLink = () => {
        if (!user) return '/login';
        switch (user.role) {
            case 'Farmer': return '/farmer';
            case 'Consumer': return '/consumer';
            case 'Transport': return '/transport';
            case 'Admin': return '/admin';
            default: return '/';
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 py-3">
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group cursor-pointer">
                    <div className="bg-primary-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                        <Leaf className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold text-neutral-900 tracking-tight">
                        Farm<span className="text-primary-600">2</span>Food
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {(!user || user.role === 'Consumer') && (
                        <>
                            <Link to="/marketplace" className="font-medium text-neutral-600 hover:text-primary-600 transition-colors">Marketplace</Link>
                            <button
                                onClick={() => {
                                    if (window.location.pathname === '/') {
                                        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                                    } else {
                                        navigate('/#about');
                                        setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100);
                                    }
                                }}
                                className="font-medium text-neutral-600 hover:text-primary-600 transition-colors"
                            >
                                About Us
                            </button>
                            <button
                                onClick={() => {
                                    if (window.location.pathname === '/') {
                                        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                                    } else {
                                        navigate('/#how-it-works');
                                        setTimeout(() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }), 100);
                                    }
                                }}
                                className="font-medium text-neutral-600 hover:text-primary-600 transition-colors"
                            >
                                How it Works
                            </button>
                        </>
                    )}
                    {user?.role === 'Farmer' && (
                        <>
                            <Link to="/farmer" className="font-bold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl">Farmer Dashboard</Link>
                            <button
                                onClick={() => {
                                    if (window.location.pathname === '/') {
                                        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                                    } else {
                                        navigate('/#how-it-works');
                                        setTimeout(() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }), 100);
                                    }
                                }}
                                className="text-xs font-black text-slate-400 uppercase tracking-widest italic hover:text-emerald-600 transition-colors"
                            >
                                View Protocols
                            </button>
                        </>
                    )}
                </div>

                {/* Search Bar (Desktop) - Only for Consumers/Visitors */}
                <div className="hidden lg:flex flex-1 max-w-md mx-8">
                    {(!user || user.role === 'Consumer') && (
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                            <input
                                type="text"
                                placeholder="Search fresh products..."
                                className="w-full bg-neutral-50 border border-neutral-200 rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all"
                            />
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    {user ? (
                        <div className="flex items-center gap-3">
                            <Link to={getDashboardLink()} className="hidden sm:flex items-center gap-2 font-bold text-neutral-700 hover:text-primary-600 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700">
                                    <User className="w-4 h-4" />
                                </div>
                                <div className="flex flex-col -gap-1">
                                    <span className="text-xs font-black uppercase text-slate-400 leading-none">{user.role}</span>
                                    <span className="leading-tight">{user.name}</span>
                                </div>
                            </Link>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="text-red-500 hover:text-red-600 hover:bg-red-50"
                            >
                                <LogOut className="w-4 h-4" />
                            </Button>
                        </div>
                    ) : (
                        <Button
                            variant="primary"
                            size="sm"
                            className="hidden sm:flex rounded-xl"
                            onClick={() => navigate('/join')}
                        >
                            <User className="w-4 h-4 mr-2" />
                            Join Now
                        </Button>
                    )}

                    {(!user || user.role === 'Consumer') && (
                        <div className="relative">
                            <Link to="/cart">
                                <Button variant="secondary" size="sm" className="rounded-xl w-10 h-10 p-0 flex items-center justify-center">
                                    <ShoppingCart className="w-5 h-5" />
                                </Button>
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in duration-300">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    )}
                    <Button variant="ghost" size="sm" className="md:hidden p-2">
                        <Menu className="w-6 h-6" />
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
