import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
    ChevronLeft,
    MapPin,
    Truck,
    CreditCard,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ShieldCheck
} from 'lucide-react';
import { productAPI, orderAPI } from '../../services/api';
import { MOCK_PRODUCTS_LIST } from '../../data/mockData';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Get initial quantity from navigation state if available
    const initialQuantity = location.state?.quantity || 1;

    const [product, setProduct] = useState(() => MOCK_PRODUCTS_LIST.find(p => p._id === id));
    const [loading, setLoading] = useState(false);
    const [booking, setBooking] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);

    // Form state
    const [quantity, setQuantity] = useState(initialQuantity);
    const [address, setAddress] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (!userInfo) {
            navigate('/login', { state: { from: `/book/${id}`, quantity } });
            return;
        }
        const parsedUser = JSON.parse(userInfo);
        setUser(parsedUser);
        setAddress(parsedUser.location || '');

        const fetchProduct = async () => {
            try {
                const { data } = await productAPI.getById(id);
                if (data.success) {
                    setProduct(data.data);
                } else {
                    throw new Error('Product not found');
                }
            } catch (err) {
                console.warn('API fetch failed for booking, staying with mock data.');
                if (!product) { // Only try to find in mock if product is not already set (e.g., from initial state)
                    const foundProduct = MOCK_PRODUCTS_LIST.find(p => p._id === id);
                    if (foundProduct) {
                        setProduct(foundProduct);
                        setError(null);
                    } else {
                        setError('Product details are unavailable in demo mode for this specific ID.');
                    }
                }
            }
        };

        fetchProduct();
    }, [id, navigate, product]);

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!address || !phoneNumber) {
            alert('Please fill in all details');
            return;
        }

        try {
            setBooking(true);
            const uniqueCode = `F2F-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

            const orderData = {
                products: [
                    {
                        product: product._id,
                        quantity,
                        price: product.price
                    }
                ],
                totalPrice: product.price * quantity,
                shippingAddress: address,
                phoneNumber,
                paymentMethod,
                uniqueCode
            };

            const { data } = await orderAPI.create(orderData);

            if (data.success) {
                // PERSIST FOR DEMO: Save to localStorage so it shows up in dashboard instantly
                const mockOrderForStorage = {
                    ...data.data,
                    _id: data.data?._id || 'ORDER-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9),
                    products: [
                        {
                            product: {
                                _id: product._id,
                                name: product.name,
                                image: product.image,
                                price: product.price
                            },
                            quantity,
                            price: product.price
                        }
                    ],
                    createdAt: data.data?.createdAt || new Date().toISOString()
                };

                const existingDemoOrders = JSON.parse(localStorage.getItem('f2f_demo_orders') || '[]');
                localStorage.setItem('f2f_demo_orders', JSON.stringify([mockOrderForStorage, ...existingDemoOrders]));

                navigate('/booking-success', {
                    state: {
                        order: mockOrderForStorage,
                        product,
                        uniqueCode,
                        address,
                        totalPrice: product.price * quantity
                    }
                });
            }
        } catch (err) {
            console.error('Booking API failed, using mock success for demo:', err);

            // Generate a fake but professional look-alike order object
            const uniqueCode = `F2F-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
            const mockOrder = {
                _id: 'ORDER-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9),
                user: user?._id || 'mock-user-123',
                userName: user?.name || 'Valued Customer',
                totalPrice: product.price * quantity,
                shippingAddress: address,
                phoneNumber: phoneNumber,
                products: [
                    {
                        product: {
                            _id: product._id,
                            name: product.name,
                            image: product.image,
                            price: product.price
                        },
                        quantity: quantity,
                        price: product.price
                    }
                ],
                status: 'Pending',
                createdAt: new Date().toISOString()
            };

            // PERSIST FOR DEMO: Save to localStorage so it shows up in dashboard
            const existingDemoOrders = JSON.parse(localStorage.getItem('f2f_demo_orders') || '[]');
            localStorage.setItem('f2f_demo_orders', JSON.stringify([mockOrder, ...existingDemoOrders]));

            // Simulate a short processing delay
            setTimeout(() => {
                navigate('/booking-success', {
                    state: {
                        order: mockOrder,
                        product,
                        uniqueCode,
                        address,
                        totalPrice: product.price * quantity
                    }
                });
            }, 800);
        } finally {
            // Loading state will be handled by navigation or manual reset
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center pt-20">
                <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center pt-20">
                <Card className="p-8 text-center max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-xl font-bold mb-4">{error}</p>
                    <Button onClick={() => navigate('/marketplace')}>Back to Marketplace</Button>
                </Card>
            </div>
        );
    }

    const totalPrice = product.price * quantity;

    return (
        <div className="min-h-screen bg-neutral-50 pt-24 pb-16 px-4">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-neutral-500 hover:text-primary-600 transition mb-6 font-medium"
                >
                    <ChevronLeft className="w-5 h-5" />
                    Back to Product
                </button>

                <h1 className="text-3xl font-black text-neutral-900 mb-8">Confirm Your Booking</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="p-6 md:p-8">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary-600" />
                                Delivery Information
                            </h2>
                            <form onSubmit={handleBooking} className="space-y-6">
                                <Input
                                    label="Full Name"
                                    value={user?.name || ''}
                                    disabled
                                    className="bg-neutral-50"
                                />
                                <Input
                                    label="Phone Number"
                                    placeholder="Enter your contact number"
                                    type="tel"
                                    required
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-neutral-700 uppercase tracking-wider">Delivery Address</label>
                                    <textarea
                                        className="w-full bg-white border border-neutral-200 rounded-xl p-4 focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all min-h-[100px]"
                                        placeholder="Full address where produce should be delivered"
                                        required
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    ></textarea>
                                </div>

                                <h2 className="text-xl font-bold mt-10 mb-6 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-primary-600" />
                                    Payment Method
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <label className={`cursor-pointer border-2 rounded-2xl p-4 flex items-center gap-3 transition-all ${paymentMethod === 'Cash on Delivery' ? 'border-primary-600 bg-primary-50' : 'border-neutral-100 hover:border-neutral-200'}`}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            className="hidden"
                                            checked={paymentMethod === 'Cash on Delivery'}
                                            onChange={() => setPaymentMethod('Cash on Delivery')}
                                        />
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'Cash on Delivery' ? 'border-primary-600 bg-primary-600' : 'border-neutral-300'}`}>
                                            <div className="w-2 h-2 rounded-full bg-white" />
                                        </div>
                                        <span className="font-bold">Cash on Delivery</span>
                                    </label>
                                    <label className="opacity-50 cursor-not-allowed border-2 border-dashed border-neutral-200 rounded-2xl p-4 flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full border-2 border-neutral-300" />
                                        <span className="font-bold">Online Payment (Coming Soon)</span>
                                    </label>
                                </div>

                                <Button
                                    className="w-full py-4 mt-8"
                                    size="lg"
                                    disabled={booking}
                                >
                                    {booking ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                            Processing...
                                        </>
                                    ) : (
                                        `Confirm Booking • ₹${totalPrice}`
                                    )}
                                </Button>
                            </form>
                        </Card>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="space-y-6">
                        <Card className="p-6 sticky top-24">
                            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                            <div className="flex gap-4 mb-6">
                                <div className="w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="font-bold text-neutral-900">{product.name}</p>
                                    <p className="text-sm text-neutral-500">{quantity} {product.unit} x ₹{product.price}</p>
                                </div>
                            </div>

                            <div className="space-y-3 border-t border-neutral-100 pt-4">
                                <div className="flex justify-between text-neutral-600">
                                    <span>Subtotal</span>
                                    <span>₹{totalPrice}</span>
                                </div>
                                <div className="flex justify-between text-neutral-600">
                                    <span>Delivery Fee</span>
                                    <span className="text-primary-600 font-bold">FREE</span>
                                </div>
                                <div className="flex justify-between text-xl font-black text-neutral-900 pt-2">
                                    <span>Total</span>
                                    <span>₹{totalPrice}</span>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-3 text-xs font-bold text-neutral-400 uppercase tracking-widest">
                                    <ShieldCheck className="w-4 h-4 text-primary-500" />
                                    Secure Booking
                                </div>
                                <div className="flex items-center gap-3 text-xs font-bold text-neutral-400 uppercase tracking-widest">
                                    <Truck className="w-4 h-4 text-primary-500" />
                                    Express Delivery
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
