import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../services/api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('userInfo'));

    // Sync state with login status
    useEffect(() => {
        const handleAuthChange = () => {
            setIsLoggedIn(!!localStorage.getItem('userInfo'));
        };
        window.addEventListener('storage', handleAuthChange);
        return () => window.removeEventListener('storage', handleAuthChange);
    }, []);

    // Load cart
    useEffect(() => {
        const fetchCart = async () => {
            if (isLoggedIn) {
                try {
                    const { data } = await cartAPI.get();
                    if (data.success) {
                        setCartItems(data.data || []);
                        return;
                    }
                } catch (err) {
                    console.warn('Could not sync cart from DB, using local store.');
                }
            }

            // Fallback to localStorage
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                try {
                    setCartItems(JSON.parse(savedCart));
                } catch (e) {
                    console.error('Failed to parse cart:', e);
                }
            }
        };

        fetchCart();
    }, [isLoggedIn]);

    // Save cart to local whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = async (product, quantity = 1) => {
        const existing = cartItems.find(item => item._id === product._id);
        const newItems = existing
            ? cartItems.map(item => item._id === product._id ? { ...item, quantity: item.quantity + quantity } : item)
            : [...cartItems, { ...product, quantity }];

        setCartItems(newItems);

        if (isLoggedIn) {
            try {
                await cartAPI.addItem(product._id, quantity);
            } catch (err) {
                console.warn('DB Cart Sync failed.');
            }
        }
    };

    const removeFromCart = async (productId) => {
        setCartItems(prev => prev.filter(item => item._id !== productId));
        if (isLoggedIn) {
            try {
                await cartAPI.removeItem(productId);
            } catch (err) {
                console.warn('DB Cart Sync failed.');
            }
        }
    };

    const updateQuantity = async (productId, quantity) => {
        if (quantity < 1) return;
        setCartItems(prev =>
            prev.map(item =>
                item._id === productId ? { ...item, quantity } : item
            )
        );
        if (isLoggedIn) {
            try {
                await cartAPI.updateQuantity(productId, quantity);
            } catch (err) {
                console.warn('DB Cart Sync failed.');
            }
        }
    };

    const clearCart = async () => {
        setCartItems([]);
        if (isLoggedIn) {
            try {
                await cartAPI.clear();
            } catch (err) {
                console.warn('DB Cart Sync failed.');
            }
        }
    };

    const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartTotal,
            cartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};
