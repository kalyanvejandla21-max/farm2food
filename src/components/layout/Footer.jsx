import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-neutral-100 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="text-xl font-bold text-neutral-900 tracking-tight block">
                            Farm<span className="text-primary-600">2</span>Food
                        </Link>
                        <p className="text-neutral-500 max-w-xs">
                            Directly connecting local farmers to your kitchen table. Fresh, organic, and honest food.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-neutral-50 rounded-full text-neutral-400 hover:text-primary-600 hover:bg-primary-50 transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-neutral-50 rounded-full text-neutral-400 hover:text-primary-600 hover:bg-primary-50 transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-neutral-50 rounded-full text-neutral-400 hover:text-primary-600 hover:bg-primary-50 transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6">Marketplace</h3>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-neutral-500 hover:text-primary-600 transition-colors">Vegetables</Link></li>
                            <li><Link to="/" className="text-neutral-500 hover:text-primary-600 transition-colors">Fruits</Link></li>
                            <li><Link to="/" className="text-neutral-500 hover:text-primary-600 transition-colors">Dairy & Eggs</Link></li>
                            <li><Link to="/" className="text-neutral-500 hover:text-primary-600 transition-colors">Grains & Pulses</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6">Portals</h3>
                        <ul className="space-y-3">
                            <li><Link to="/farmer" className="text-neutral-500 hover:text-primary-600 transition-colors">Farmer Portal</Link></li>
                            <li><Link to="/transport" className="text-neutral-500 hover:text-primary-600 transition-colors">Transport Hub</Link></li>
                            <li><Link to="/admin" className="text-neutral-500 hover:text-primary-600 transition-colors">Admin Central</Link></li>
                            <li><Link to="/login" className="text-neutral-500 hover:text-primary-600 transition-colors">User Login</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-neutral-400 mt-0.5" />
                                <span className="text-neutral-500">support@farm2food.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-neutral-400 mt-0.5" />
                                <span className="text-neutral-500">+91 98765 43210</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-neutral-400 mt-0.5" />
                                <span className="text-neutral-500">123 Farm Lane, Rural Valley, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-400">
                    <p>© 2026 Farm2Food. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-neutral-600">Privacy Policy</a>
                        <a href="#" className="hover:text-neutral-600">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
