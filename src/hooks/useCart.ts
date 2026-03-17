import { useEffect, useMemo, useState } from 'react';
import { db } from '../data/db';
import type { CartItem, Guitar } from '../types/cart.types';

export const useCart = () => {
    // State Inicial del carrito desde localStorage o un array vacio
    const inicialCart = (): CartItem[] => {
        const localStorageCart = localStorage.getItem('cart');
        return localStorageCart ? JSON.parse(localStorageCart) : [];
    };
    const [data] = useState(db);
    const [cart, setCart] = useState(inicialCart());

    const MIN_QUANTITY = 1;
    const MAX_QUANTITY = 5;

    // Cargar el carrito desde localStorage al montar el componente
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    function addToCart(item: Guitar) {
        const itemExist = cart.findIndex((guitar) => guitar.id === item.id);
        if (itemExist >= 0) {
            // Si el item ya existe en el carrito
            if (cart[itemExist].quantity >= MAX_QUANTITY) return;
            const updateCart = [...cart];
            updateCart[itemExist].quantity++;
            setCart(updateCart);
        } else {
            const newItem = { ...item, quantity: 1 };
            setCart([...cart, newItem]);
        }
    }

    function incrementQuantity(id : Guitar['id']) {
        const updateCart = cart.map((item) => {
            if (item.id === id && item.quantity < MAX_QUANTITY) {
                return { ...item, quantity: item.quantity + 1 };
            }
            return item;
        });
        setCart(updateCart);
    }

    function decreaseQuantity(id : Guitar['id']) {
        const updateCart = cart.map((item) => {
            if (item.id === id && item.quantity > MIN_QUANTITY) {
                return { ...item, quantity: item.quantity - 1 };
            }
            return item;
        });
        setCart(updateCart);
    }

    function removeFromCart(id : Guitar['id']) {
        setCart((prev) => prev.filter((guitar) => guitar.id !== id));
    }

    function clearCart() {
        setCart([]);
    }
    // Calcular si el carrito esta vacio y el total del carrito usando useMemo para optimizar el rendimiento
    const isEmpty = useMemo(() => cart.length === 0, [cart]);
    // Calcular el total del carrito usando useMemo para optimizar el rendimiento
    const cartTotal = useMemo(
        () =>
            cart.reduce((total, item) => total + item.price * item.quantity, 0),
        [cart],
    );
    return {
        data,
        cart,
        addToCart,
        incrementQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        isEmpty,
        cartTotal,
    };
};
