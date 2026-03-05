import { useState, useEffect } from 'react';
import {
    Plus,
    Package,
    ShoppingCart,
    ArrowUpRight,
    Search,
    MoreVertical,
    CheckCircle2,
    Clock,
    LayoutDashboard,
    BarChart3,
    Edit,
    Trash2,
    Camera,
    Calendar,
    DollarSign,
    Tag,
    ChevronRight,
    AlertCircle,
    X,
    Filter,
    LogOut
} from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { useNavigate } from 'react-router-dom';
import { orderAPI, productAPI } from '../../services/api';
import indianFarmerImg from '../../assets/indian_farmer.png';

const FARMER_MENU = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'My Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'add-product', label: 'Add Product', icon: Plus }
];

const FarmerDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (!userInfo) {
            navigate('/join');
            return;
        }
        const user = JSON.parse(userInfo);
        if (user.role !== 'Farmer') {
            navigate('/marketplace');
        }
    }, [navigate]);
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        activeOrders: 0,
        productsCount: 0,
        pendingOrders: 0
    });

    // Form State
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: 'Vegetables',
        price: '',
        unit: 'kg',
        stock: '',
        image: '',
        description: '',
        harvestDate: '',
        isOrganic: true
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            // 1. Fetch from API with fallbacks
            let apiOrders = [];
            let apiProducts = [];
            let apiProductCount = 0;

            try {
                const [ordersRes, productsRes] = await Promise.all([
                    orderAPI.getFarmerOrders(),
                    productAPI.getAll()
                ]);

                if (ordersRes.data.success) apiOrders = ordersRes.data.data;
                if (productsRes.data.success) {
                    apiProducts = productsRes.data.data || [];
                    apiProductCount = productsRes.data.count || apiProducts.length;
                }
            } catch (err) {
                console.warn('API sync unavailable, using local demo data only');
            }

            // 2. Define Starter Orders (if no API/Demo data exists)
            const starterOrders = apiOrders.length === 0 ? [] : []; // Keep empty as per previous request, but could add context later

            // 3. Get Demo Data from localStorage
            const demoOrders = JSON.parse(localStorage.getItem('f2f_demo_orders') || '[]');
            const demoProducts = JSON.parse(localStorage.getItem('f2f_demo_products') || '[]');

            // 4. Merge Data
            const finalOrders = [...apiOrders, ...demoOrders];
            const finalProducts = [...demoProducts, ...apiProducts];

            // 5. Update State
            setOrders(finalOrders);
            setProducts(finalProducts);

            // 6. Calculate Stats correctly from combined data
            const totalSales = finalOrders
                .filter(o => o.status === 'Delivered' || o.status === 'Completed')
                .reduce((acc, o) => acc + (o.totalPrice || 0), 0);

            setStats({
                totalSales,
                totalOrders: finalOrders.length,
                activeOrders: finalOrders.filter(o => o.status !== 'Delivered' && o.status !== 'Completed').length,
                productsCount: finalProducts.length,
                pendingOrders: finalOrders.filter(o => o.status === 'Pending').length
            });

        } catch (error) {
            console.error('Critical error in fetchData:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewProduct({ ...newProduct, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            let savedProduct = { ...newProduct, _id: editId || 'PROD-' + Date.now() };

            try {
                if (isEditing) {
                    const { data } = await productAPI.update(editId, newProduct);
                    if (data.success) savedProduct = data.data;
                } else {
                    const { data } = await productAPI.create(newProduct);
                    if (data.success) savedProduct = data.data;
                }
            } catch (err) {
                console.warn('API sync failed, saving to local demo inventory');
            }

            // Sync with localStorage
            const demoProducts = JSON.parse(localStorage.getItem('f2f_demo_products') || '[]');
            if (isEditing) {
                const updated = demoProducts.map(p => p._id === editId ? savedProduct : p);
                localStorage.setItem('f2f_demo_products', JSON.stringify(updated));
            } else {
                localStorage.setItem('f2f_demo_products', JSON.stringify([savedProduct, ...demoProducts]));
            }

            alert(`SUCCESS: ${newProduct.name} is ${isEditing ? 'updated' : 'now live'}!`);

        } catch (err) {
            console.error('Operation failed:', err);
        } finally {
            resetForm();
            setActiveTab('products');
            setLoading(false);
            fetchData();
        }
    };

    const resetForm = () => {
        setNewProduct({
            name: '',
            category: 'Vegetables',
            price: '',
            unit: 'kg',
            stock: '',
            image: '',
            description: '',
            harvestDate: '',
            isOrganic: true
        });
        setIsEditing(false);
        setEditId(null);
    };

    const handleEditProduct = (product) => {
        setNewProduct({
            name: product.name,
            category: product.category || 'Vegetables',
            price: product.price,
            unit: product.unit || 'kg',
            stock: product.stock,
            image: product.image || '',
            description: product.description || '',
            harvestDate: product.harvestDate ? product.harvestDate.split('T')[0] : '',
            isOrganic: product.isOrganic !== undefined ? product.isOrganic : true
        });
        setIsEditing(true);
        setEditId(product._id);
        setActiveTab('add-product');
    };

    const handleUpdateStock = async (id, currentStock, name) => {
        const newStock = window.prompt(`Enter new stock for ${name}:`, currentStock);
        if (newStock === null || isNaN(newStock)) return;
        const stockValue = parseInt(newStock);

        try {
            await productAPI.update(id, { stock: stockValue });
        } catch (err) {
            console.error('Stock update failed on server, updating locally:', err);
        }

        // Update local state
        setProducts(prev => prev.map(p => p._id === id ? { ...p, stock: stockValue } : p));

        // Update localStorage demo products
        const demoProducts = JSON.parse(localStorage.getItem('f2f_demo_products') || '[]');
        const updated = demoProducts.map(p => p._id === id ? { ...p, stock: stockValue } : p);
        localStorage.setItem('f2f_demo_products', JSON.stringify(updated));

        alert('Stock updated successfully!');
    };

    const handleDeleteProduct = async (id, name) => {
        if (!window.confirm(`Are you sure you want to remove ${name}?`)) return;

        try {
            await productAPI.delete(id);
        } catch (err) {
            console.error('Delete failed from server, removing locally:', err);
        }

        // Remove from local state
        setProducts(prev => prev.filter(p => p._id !== id));

        // Remove from localStorage demo products
        const demoProducts = JSON.parse(localStorage.getItem('f2f_demo_products') || '[]');
        const updated = demoProducts.filter(p => p._id !== id);
        localStorage.setItem('f2f_demo_products', JSON.stringify(updated));

        alert(`${name} removed from listings.`);
    };

    const handleUpdateStatus = async (orderId, newStatus) => {
        try {
            await orderAPI.updateStatus(orderId, newStatus);
        } catch (err) {
            console.error('Status update failed, applying to local demo orders:', err);
        }

        // Update local state
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));

        // Persist status change for demo orders in localStorage
        const demoOrders = JSON.parse(localStorage.getItem('f2f_demo_orders') || '[]');
        const updatedDemoOrders = demoOrders.map(o => o._id === orderId ? { ...o, status: newStatus } : o);
        localStorage.setItem('f2f_demo_orders', JSON.stringify(updatedDemoOrders));

        alert(`Order status updated to ${newStatus}`);
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
        navigate('/');
    };

    const renderDashboard = () => (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Sales', value: `₹${stats.totalSales}`, icon: DollarSign, color: 'emerald', trend: '+12%' },
                    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'blue', trend: '+5%' },
                    { label: 'Products', value: stats.productsCount, icon: Package, color: 'amber', trend: 'Stable' },
                    { label: 'Pending', value: stats.pendingOrders, icon: Clock, color: 'rose', trend: 'Action Needed' }
                ].map((stat, i) => (
                    <Card key={i} className="p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all border-none shadow-lg shadow-slate-100/50">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full bg-${stat.color === 'emerald' ? 'emerald' : 'slate'}-50 text-${stat.color === 'emerald' ? 'emerald' : 'slate'}-600`}>
                                {stat.trend}
                            </span>
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Orders Table Preview */}
                <Card className="lg:col-span-2 p-0 overflow-hidden border-none shadow-xl shadow-slate-200/40">
                    <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-white">
                        <h3 className="text-lg font-black text-slate-900">Recent Activity</h3>
                        <Button variant="ghost" size="sm" className="text-emerald-600 font-bold hover:bg-emerald-50 rounded-xl" onClick={() => setActiveTab('orders')}>
                            View All Orders <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                    <th className="px-8 py-5">Buyer</th>
                                    <th className="px-8 py-5">Product</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5 text-right">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {orders.length > 0 ? orders.slice(0, 5).map(order => (
                                    <tr key={order._id} className="hover:bg-slate-50/50 transition-all group cursor-pointer">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 font-black text-xs border border-slate-200">
                                                    {order.consumer?.name?.charAt(0) || 'C'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900">{order.consumer?.name || 'Retail Buyer'}</p>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">ID: #{order._id.slice(-6)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <p className="text-sm font-semibold text-slate-700">
                                                {order.products.map(p => p.product?.name).join(', ') || 'Fresh Produce'}
                                            </p>
                                        </td>
                                        <td className="px-8 py-5">
                                            <Badge variant={order.status === 'Delivered' ? 'success' : 'warning'}>{order.status}</Badge>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <p className="text-sm font-black text-slate-900">₹{order.totalPrice}</p>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-4">
                                                    <ShoppingCart className="w-8 h-8" />
                                                </div>
                                                <p className="text-slate-400 font-medium">No sales activity yet</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Inventory Alerts */}
                <Card className="p-0 border-none shadow-xl shadow-slate-200/40 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 bg-white">
                        <h3 className="text-lg font-black text-slate-900">Inventory Status</h3>
                    </div>
                    <div className="p-6 space-y-4">
                        {products.length > 0 ? products
                            .filter(p => p.stock < 10)
                            .slice(0, 3)
                            .map((p, i) => (
                                <div key={i} className={`p-4 rounded-3xl border border-rose-100 bg-rose-50/30 flex items-center gap-4`}>
                                    <div className={`w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600`}>
                                        <Package className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-black text-slate-900">{p.name}</p>
                                        <p className={`text-[10px] font-black text-rose-600 tracking-widest`}>LOW STOCK</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-slate-900">{p.stock} {p.unit}</p>
                                    </div>
                                </div>
                            )) : (
                            <p className="text-center py-4 text-slate-400 font-medium">No inventory alerts</p>
                        )}
                        {products.length > 0 && products.filter(p => p.stock < 10).length === 0 && (
                            <div className="p-4 rounded-3xl border border-emerald-100 bg-emerald-50/30 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-black text-slate-900">All stocks healthy</p>
                                    <p className="text-[10px] font-black text-emerald-600 tracking-widest">GOOD CONDITION</p>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );

    const renderProducts = () => (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <h2 className="text-2xl font-black text-slate-900">Inventory Management</h2>
                <div className="flex gap-4 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            className="w-full sm:w-64 bg-white border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500/10"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button onClick={() => setActiveTab('add-product')} className="rounded-2xl shrink-0">
                        <Plus className="w-4 h-4 mr-2" /> Add New
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.length > 0 ? products
                    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map(product => (
                        <Card key={product._id} className="p-0 overflow-hidden border-none shadow-xl shadow-slate-200/30 group">
                            <div className="relative h-48">
                                <img src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button
                                        onClick={() => handleEditProduct(product)}
                                        className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-slate-600 hover:text-emerald-600 transition-colors shadow-sm"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteProduct(product._id, product.name)}
                                        className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-slate-600 hover:text-rose-600 transition-colors shadow-sm"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="absolute bottom-4 left-4 bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase">
                                    {product.category}
                                </div>
                            </div>
                            <div className="p-6">
                                <h4 className="text-lg font-black text-slate-900 mb-2">{product.name}</h4>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Current Stock</p>
                                        <p className="text-xl font-black text-slate-900">{product.stock} <span className="text-sm text-slate-400 font-bold">{product.unit}</span></p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Price</p>
                                        <p className="text-xl font-black text-emerald-600">₹{product.price}</p>
                                    </div>
                                </div>
                                <div className="mt-6 pt-6 border-t border-slate-50">
                                    <button
                                        onClick={() => handleUpdateStock(product._id, product.stock, product.name)}
                                        className="w-full py-3 bg-slate-50 text-slate-600 font-bold rounded-2xl text-sm hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Plus className="w-4 h-4" /> Update Stock
                                    </button>
                                </div>
                            </div>
                        </Card>
                    )) : (
                    <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                        <Package className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Build Your Catalog</h3>
                        <p className="text-slate-500 mb-8 max-w-xs mx-auto">Start listing your fresh farm produce to reach conscious consumers.</p>
                        <Button onClick={() => setActiveTab('add-product')}>List First Product</Button>
                    </div>
                )}
            </div>
        </div>
    );

    const renderAddProduct = () => (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black text-slate-900 mb-8">{isEditing ? 'Edit Listing' : 'List New Produce'}</h2>
            <Card className="p-8 border-none shadow-2xl shadow-slate-200/50 rounded-[3rem]">
                <form onSubmit={handleAddProduct} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Left Side: Media */}
                        <div className="space-y-6">
                            <div
                                onClick={() => document.getElementById('photo-upload').click()}
                                className="relative aspect-video rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 overflow-hidden group cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/30 transition-all">
                                {newProduct.image ? (
                                    <img src={newProduct.image} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <Camera className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform" />
                                        <p className="text-xs font-bold uppercase tracking-widest italic">Upload Product Shot</p>
                                    </>
                                )}
                                <input
                                    id="photo-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                                <div className="absolute bottom-4 left-4 right-4 p-2 bg-white/90 backdrop-blur text-[8px] rounded-xl font-bold text-slate-400 uppercase tracking-tight text-center">
                                    {newProduct.image ? "Change Image" : "Click to select a file"}
                                </div>
                            </div>

                            <Input
                                label="Product Name"
                                placeholder="e.g. Organic Alphonso Mangoes"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                required
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <Select
                                    label="Category"
                                    options={[
                                        { label: 'Vegetables', value: 'Vegetables' },
                                        { label: 'Fruits', value: 'Fruits' },
                                        { label: 'Grains', value: 'Grains' },
                                        { label: 'Dairy', value: 'Dairy' }
                                    ]}
                                    value={newProduct.category}
                                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                />
                                <div className="flex items-end pb-1 ml-4">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div
                                            onClick={() => setNewProduct({ ...newProduct, isOrganic: !newProduct.isOrganic })}
                                            className={`w-12 h-6 rounded-full transition-all flex items-center p-1 ${newProduct.isOrganic ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full transition-all shadow-sm ${newProduct.isOrganic ? 'translate-x-6' : 'translate-x-0'}`} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-700">Organic</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Pricing & Stock */}
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Price (₹)"
                                    type="number"
                                    placeholder="45"
                                    value={newProduct.price}
                                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    required
                                />
                                <Select
                                    label="Per Unit"
                                    options={[
                                        { label: 'Per kg', value: 'kg' },
                                        { label: 'Per Dozen', value: 'dozen' },
                                        { label: 'Per Bunch', value: 'bunch' },
                                        { label: 'Per Ltr', value: 'ltr' }
                                    ]}
                                    value={newProduct.unit}
                                    onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                                />
                            </div>

                            <Input
                                label="Initial Stock Level"
                                type="number"
                                placeholder="100"
                                value={newProduct.stock}
                                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                required
                            />

                            <Input
                                label="Harvest Date"
                                type="date"
                                value={newProduct.harvestDate}
                                onChange={(e) => setNewProduct({ ...newProduct, harvestDate: e.target.value })}
                                required
                            />

                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">Description</label>
                                <textarea
                                    className="w-full bg-white border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 outline-none transition-all min-h-[120px]"
                                    placeholder="Tell buyers why your harvest is special..."
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                    required
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-slate-50 flex gap-4">
                        <button
                            variant="secondary"
                            type="button"
                            onClick={() => {
                                resetForm();
                                setActiveTab('products');
                            }}
                            className="flex-1 bg-slate-100 text-slate-600 font-bold py-3 rounded-2xl hover:bg-slate-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <Button type="submit" className="flex-[2] rounded-2xl">{isEditing ? 'Save Changes' : 'Create Listing'}</Button>
                    </div>
                </form>
            </Card>
        </div>
    );

    const renderOrders = () => (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <h2 className="text-2xl font-black text-slate-900">Retail Orders</h2>
                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            className="w-full sm:w-64 bg-white border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500/10"
                            placeholder="Search orders..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <Card className="p-0 border-none shadow-xl shadow-slate-200/40 overflow-hidden">
                <div className="overflow-x-auto text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-8 py-5">Order ID</th>
                                <th className="px-8 py-5">Product(s)</th>
                                <th className="px-8 py-5">Qty</th>
                                <th className="px-8 py-5">Buyer</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-[14px] normal-case tracking-normal">
                            {orders.length > 0 ? orders
                                .filter(o =>
                                    o._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    (o.consumer?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    o.products.some(p => (p.product?.name || '').toLowerCase().includes(searchQuery.toLowerCase()))
                                )
                                .map(order => (
                                    <tr key={order._id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-8 py-5 font-black text-slate-900">#{order._id.slice(-6).toUpperCase()}</td>
                                        <td className="px-8 py-5">
                                            <p className="font-bold text-slate-800">{order.products.map(p => p.product?.name).join(', ')}</p>
                                        </td>
                                        <td className="px-8 py-5 font-bold text-slate-600">{order.products.reduce((acc, p) => acc + (p.quantity || 0), 0)} units</td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] uppercase">{order.consumer?.name?.charAt(0) || 'B'}</div>
                                                <span className="font-medium">{order.consumer?.name || 'Local Customer'}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <Badge variant={order.status === 'Pending' ? 'warning' : 'success'}>{order.status}</Badge>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex gap-2">
                                                {order.status !== 'Delivered' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(order._id, 'Delivered')}
                                                        className="text-emerald-600 font-black hover:underline text-xs"
                                                    >
                                                        Complete
                                                    </button>
                                                )}
                                                <button className="text-slate-400 hover:text-slate-900 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                <tr><td colSpan="6" className="px-8 py-20 text-center text-slate-400 font-bold">You have no active orders to fulfill yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );

    return (
        <div className="flex bg-[#fcfdfe] min-h-screen">
            {/* Custom Sidebar for Farmer with Active Tab Control */}
            <aside className="fixed left-0 top-0 h-full w-24 lg:w-72 bg-white border-r border-slate-100 z-50 transition-all">
                <div className="p-8 mb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-200">f</div>
                        <span className="text-xl font-black text-slate-900 hidden lg:block tracking-tighter">Farm2Food</span>
                    </div>
                </div>

                <nav className="px-4 space-y-2">
                    {FARMER_MENU.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-3xl transition-all ${activeTab === item.id
                                ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-200'
                                : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
                        >
                            <item.icon className="w-6 h-6 flex-shrink-0" />
                            <span className="font-bold hidden lg:block">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="absolute bottom-8 left-0 w-full px-4">
                    <div className="p-6 bg-slate-900 rounded-[2rem] text-white hidden lg:block relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/20 rounded-full -mr-12 -mt-12 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        <p className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">Pro Plan</p>
                        <h4 className="text-sm font-bold mb-4">Unlimited listings & direct consumer access</h4>
                        <button className="w-full py-2 bg-emerald-500 rounded-xl text-xs font-black hover:bg-emerald-400 transition-colors">Manage Subscription</button>
                    </div>
                </div>
            </aside>

            <main className="flex-1 ml-24 lg:ml-72 p-6 lg:p-12 overflow-y-auto pt-12">
                {/* Header Info */}
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
                            Namaste! <span className="text-emerald-600 font-bold italic">Farmer Sahab</span>
                        </h1>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Verified Harvest Partner • Since 2024</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Clock className="w-5 h-5 text-slate-400" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                        </div>
                        <div
                            onClick={handleLogout}
                            className="relative w-12 h-12 rounded-2xl bg-slate-200 overflow-hidden border-2 border-slate-100 cursor-pointer hover:border-emerald-500 transition-all group"
                            title="Log Out"
                        >
                            <img src={indianFarmerImg} alt="Farmer" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <LogOut className="w-5 h-5 text-emerald-700" />
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="h-[60vh] flex flex-col items-center justify-center">
                        <div className="w-16 h-16 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-4" />
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Syncing with your farm...</p>
                    </div>
                ) : (
                    <>
                        {activeTab === 'dashboard' && renderDashboard()}
                        {activeTab === 'products' && renderProducts()}
                        {activeTab === 'add-product' && renderAddProduct()}
                        {activeTab === 'orders' && renderOrders()}
                    </>
                )}
            </main>
        </div>
    );
};

export default FarmerDashboard;

