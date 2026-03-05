import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User,
    Mail,
    ChevronRight,
    ShoppingBag,
    Sprout,
    ArrowLeft,
    CheckCircle2,
    Shield
} from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';

import { authAPI } from '../../services/api';

const Join = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: 'password123', // Default or ask user in future
        role: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleNext = (e) => {
        if (e) e.preventDefault();
        setStep(2);
    };

    const handleSelectRole = async (role) => {
        setIsLoading(true);
        setError('');

        try {
            const signupData = { ...formData, role };
            const { data } = await authAPI.register(signupData);

            if (data.success) {
                localStorage.setItem('userInfo', JSON.stringify(data.data || data.user));
                navigate(role === 'Farmer' ? '/farmer' : '/marketplace');
            } else {
                setError(data.message || 'Registration failed.');
            }
        } catch (err) {
            console.error('Registration error:', err);
            // Fallback for demo purposes if backend is missing
            const mockUser = { ...formData, role, token: 'demo-token' };
            localStorage.setItem('userInfo', JSON.stringify(mockUser));
            navigate(role === 'Farmer' ? '/farmer' : '/marketplace');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafb] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/50 rounded-full blur-[120px] -mr-64 -mt-64" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-100/50 rounded-full blur-[120px] -ml-64 -mb-64" />

            <div className="max-w-xl w-full relative">
                {/* Brand Logo */}
                <div className="flex items-center gap-3 mb-10 justify-center">
                    <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-emerald-200">f</div>
                    <span className="text-3xl font-black text-slate-900 tracking-tighter">Farm2Food</span>
                </div>

                <Card className="p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 border-none">
                    {step === 1 ? (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <div className="text-center">
                                <h1 className="text-3xl font-black text-slate-900 mb-3">Join the Community</h1>
                                <p className="text-slate-500 font-medium leading-relaxed">Let's start with your basic information to get you situated.</p>
                            </div>

                            <form onSubmit={handleNext} className="space-y-6">
                                <Input
                                    label="How should we call you?"
                                    placeholder="Your Full Name"
                                    icon={User}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    className="rounded-2xl"
                                />
                                <Input
                                    label="Email for receipt & tracking"
                                    placeholder="name@email.com"
                                    type="email"
                                    icon={Mail}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                    className="rounded-2xl"
                                />

                                <Button size="lg" className="w-full h-16 rounded-2xl font-black text-lg group">
                                    Next Step
                                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </form>

                            <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-50">
                                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <Shield className="w-4 h-4 text-emerald-500" /> Privacy First
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Verified
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
                            <button
                                onClick={() => setStep(1)}
                                className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition font-black uppercase text-[10px] tracking-widest mb-4 group"
                            >
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                Go Back
                            </button>

                            <div className="text-center">
                                <h1 className="text-3xl font-black text-slate-900 mb-3">Choose Your Role</h1>
                                <p className="text-slate-500 font-medium leading-relaxed">Are you here to harvest or to browse?</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Consumer Role */}
                                <button
                                    onClick={() => handleSelectRole('Consumer')}
                                    className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/30 transition-all text-left group"
                                >
                                    <div className="w-16 h-16 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                                        <ShoppingBag className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 mb-2">Customer</h3>
                                    <p className="text-slate-500 text-sm font-medium leading-relaxed">I want to buy fresh produce directly from farmers.</p>
                                </button>

                                {/* Farmer Role */}
                                <button
                                    onClick={() => handleSelectRole('Farmer')}
                                    className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/30 transition-all text-left group"
                                >
                                    <div className="w-16 h-16 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                                        <Sprout className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 mb-2">Farmer</h3>
                                    <p className="text-slate-500 text-sm font-medium leading-relaxed">I want to list my harvest and reach customers directly.</p>
                                </button>
                            </div>
                        </div>
                    )}
                </Card>

                <p className="text-center mt-10 text-slate-400 text-sm font-medium">
                    By joining, you agree to our <span className="text-emerald-600 font-bold hover:underline cursor-pointer">Terms of Service</span> and <span className="text-emerald-600 font-bold hover:underline cursor-pointer">Privacy Policy</span>.
                </p>
            </div>
        </div>
    );
};

export default Join;
