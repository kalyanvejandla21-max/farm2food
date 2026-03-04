import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, Leaf } from 'lucide-react';
import Button from '../common/Button';

const Navbar = () => {
    const navigate = useNavigate();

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
                    <a href="#" className="font-medium text-neutral-600 hover:text-primary-600 transition-colors">Marketplace</a>
                    <a href="#" className="font-medium text-neutral-600 hover:text-primary-600 transition-colors">Farmers</a>
                    <a href="#" className="font-medium text-neutral-600 hover:text-primary-600 transition-colors">How it Works</a>
                </div>

                {/* Search Bar (Desktop) */}
                <div className="hidden lg:flex flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                            type="text"
                            placeholder="Search fresh products..."
                            className="w-full bg-neutral-50 border border-neutral-200 rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="hidden sm:flex"
                        onClick={() => navigate('/login')}
                    >
                        <User className="w-5 h-5 mr-2" />
                        Login
                    </Button>
                    <div className="relative">
                        <Button variant="primary" size="sm" className="rounded-full w-10 h-10 p-0">
                            <ShoppingCart className="w-5 h-5" />
                        </Button>
                        <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                            0
                        </span>
                    </div>
                    <Button variant="ghost" size="sm" className="md:hidden p-2">
                        <Menu className="w-6 h-6" />
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
