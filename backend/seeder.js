const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const users = [
    {
        name: 'Ravi Sharma',
        email: 'farmer@test.com',
        password: 'password123',
        role: 'Farmer',
        location: 'Nashik, Maharashtra',
        verified: true,
    },
    {
        name: 'Priya Patel',
        email: 'farmer2@test.com',
        password: 'password123',
        role: 'Farmer',
        location: 'Pune, Maharashtra',
        verified: true,
    },
    {
        name: 'Amit Consumer',
        email: 'consumer@test.com',
        password: 'password123',
        role: 'Consumer',
        location: 'Mumbai, Maharashtra',
        verified: true,
    },
    {
        name: 'Raj Transport',
        email: 'transport@test.com',
        password: 'password123',
        role: 'Transport',
        location: 'Pune, Maharashtra',
        verified: true,
    },
    {
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'password123',
        role: 'Admin',
        location: 'Delhi',
        verified: true,
    },
];

const importData = async () => {
    try {
        await connectDB();

        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();

        // Hash passwords and insert users
        const hashedUsers = await Promise.all(
            users.map(async (user) => ({
                ...user,
                password: await bcrypt.hash(user.password, 10),
            }))
        );
        const createdUsers = await User.insertMany(hashedUsers);
        console.log('Users seeded!');

        const farmer1 = createdUsers.find(u => u.email === 'farmer@test.com');
        const farmer2 = createdUsers.find(u => u.email === 'farmer2@test.com');

        const products = [
            // ── VEGETABLES ──────────────────────────────────────────
            {
                farmer: farmer1._id,
                name: 'Fresh Tomatoes',
                category: 'Vegetables',
                price: 35,
                unit: 'kg',
                stock: 200,
                harvestDate: new Date('2026-02-28'),
                qualityBadge: 'Organic',
                deliveryEstimate: '1-2 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer1._id,
                name: 'Green Spinach',
                category: 'Vegetables',
                price: 20,
                unit: 'bunch',
                stock: 150,
                harvestDate: new Date('2026-03-01'),
                qualityBadge: 'Organic',
                deliveryEstimate: '1 Day',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Carrots',
                category: 'Vegetables',
                price: 40,
                unit: 'kg',
                stock: 100,
                harvestDate: new Date('2026-02-27'),
                qualityBadge: 'Premium',
                deliveryEstimate: '2-3 Days',
                location: 'Pune, Maharashtra',
                image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Cauliflower',
                category: 'Vegetables',
                price: 55,
                unit: 'piece',
                stock: 80,
                harvestDate: new Date('2026-03-01'),
                qualityBadge: 'Standard',
                deliveryEstimate: '1-2 Days',
                location: 'Pune, Maharashtra',
                image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer1._id,
                name: 'Green Capsicum',
                category: 'Vegetables',
                price: 60,
                unit: 'kg',
                stock: 120,
                harvestDate: new Date('2026-03-01'),
                qualityBadge: 'Organic',
                deliveryEstimate: '1-2 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Brinjal (Eggplant)',
                category: 'Vegetables',
                price: 30,
                unit: 'kg',
                stock: 90,
                harvestDate: new Date('2026-02-26'),
                qualityBadge: 'Standard',
                deliveryEstimate: '2-3 Days',
                location: 'Pune, Maharashtra',
                image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=600',
            },

            // ── FRUITS ──────────────────────────────────────────────
            {
                farmer: farmer1._id,
                name: 'Alphonso Mangoes',
                category: 'Fruits',
                price: 350,
                unit: 'dozen',
                stock: 60,
                harvestDate: new Date('2026-02-25'),
                qualityBadge: 'Premium',
                deliveryEstimate: '2-3 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Fresh Bananas',
                category: 'Fruits',
                price: 45,
                unit: 'dozen',
                stock: 200,
                harvestDate: new Date('2026-03-01'),
                qualityBadge: 'Organic',
                deliveryEstimate: '1 Day',
                location: 'Pune, Maharashtra',
                image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer1._id,
                name: 'Watermelon',
                category: 'Fruits',
                price: 25,
                unit: 'kg',
                stock: 50,
                harvestDate: new Date('2026-02-28'),
                qualityBadge: 'Standard',
                deliveryEstimate: '1-2 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Red Apples',
                category: 'Fruits',
                price: 180,
                unit: 'kg',
                stock: 75,
                harvestDate: new Date('2026-02-20'),
                qualityBadge: 'Premium',
                deliveryEstimate: '2-3 Days',
                location: 'Himachal Pradesh',
                image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer1._id,
                name: 'Sweet Grapes',
                category: 'Fruits',
                price: 120,
                unit: 'kg',
                stock: 85,
                harvestDate: new Date('2026-02-25'),
                qualityBadge: 'Organic',
                deliveryEstimate: '1-2 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Pomegranate',
                category: 'Fruits',
                price: 200,
                unit: 'kg',
                stock: 40,
                harvestDate: new Date('2026-02-22'),
                qualityBadge: 'Premium',
                deliveryEstimate: '1-2 Days',
                location: 'Pune, Maharashtra',
                image: 'https://images.unsplash.com/photo-1508421883558-44e9e50cf27e?auto=format&fit=crop&q=80&w=600',
            },

            // ── GRAINS ──────────────────────────────────────────────
            {
                farmer: farmer1._id,
                name: 'Basmati Rice',
                category: 'Grains',
                price: 95,
                unit: 'kg',
                stock: 500,
                harvestDate: new Date('2026-01-15'),
                qualityBadge: 'Premium',
                deliveryEstimate: '3-4 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9e917?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Whole Wheat',
                category: 'Grains',
                price: 40,
                unit: 'kg',
                stock: 800,
                harvestDate: new Date('2026-01-20'),
                qualityBadge: 'Organic',
                deliveryEstimate: '3-4 Days',
                location: 'Punjab',
                image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer1._id,
                name: 'Yellow Toor Dal',
                category: 'Grains',
                price: 130,
                unit: 'kg',
                stock: 300,
                harvestDate: new Date('2026-01-10'),
                qualityBadge: 'Standard',
                deliveryEstimate: '3-5 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Jowar (Sorghum)',
                category: 'Grains',
                price: 55,
                unit: 'kg',
                stock: 250,
                harvestDate: new Date('2026-01-25'),
                qualityBadge: 'Organic',
                deliveryEstimate: '3-4 Days',
                location: 'Pune, Maharashtra',
                image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer1._id,
                name: 'Black Chickpeas',
                category: 'Grains',
                price: 110,
                unit: 'kg',
                stock: 180,
                harvestDate: new Date('2026-01-18'),
                qualityBadge: 'Standard',
                deliveryEstimate: '3-5 Days',
                location: 'Nashik, Maharashtra',
                image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&q=80&w=600',
            },
            {
                farmer: farmer2._id,
                name: 'Pearl Millet (Bajra)',
                category: 'Grains',
                price: 35,
                unit: 'kg',
                stock: 400,
                harvestDate: new Date('2026-02-05'),
                qualityBadge: 'Organic',
                deliveryEstimate: '3-4 Days',
                location: 'Rajasthan',
                image: 'https://images.unsplash.com/photo-1634467524884-897d0af5e104?auto=format&fit=crop&q=80&w=600',
            },
        ];

        await Product.insertMany(products);
        console.log(`${products.length} Products seeded!`);

        console.log('\n✅ All data imported successfully!');
        console.log('\n📋 Test Credentials:');
        console.log('  Farmer  → farmer@test.com  / password123');
        console.log('  Consumer→ consumer@test.com / password123');
        console.log('  Transport→ transport@test.com / password123');
        console.log('  Admin   → admin@test.com    / password123');
        process.exit();
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

importData();
