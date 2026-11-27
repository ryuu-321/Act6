import React, { createContext, useState } from 'react';

// 1. Create the global context
export const AppContext = createContext();

const MAX_PER_ITEM = 5;

// 2. Provider component: holds the shared state and the functions that update it
export function AppProvider({ children }) {
  const [cart, setCart] = useState([]); // shared data: [{ id, name, emoji, price, qty }]
  const [loading, setLoading] = useState(false); // shared loading state
  const [loadingText, setLoadingText] = useState('');
  const [error, setError] = useState(null); // shared error state

  // Simulates a 1 second "save", then runs the update
  const withDelay = (text, update) => {
    setError(null);
    setLoadingText(text);
    setLoading(true);
    setTimeout(() => {
      update();
      setLoading(false);
    }, 1000);
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing && existing.qty >= MAX_PER_ITEM) {
      setError(`You can only add up to ${MAX_PER_ITEM} of ${product.name}.`);
      return;
    }
    withDelay('Adding to cart...', () => {
      setCart((prev) => {
        const found = prev.find((item) => item.id === product.id);
        if (found) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...product, qty: 1 }];
      });
    });
  };

  const removeFromCart = (id) => {
    withDelay('Removing item...', () => {
      setCart((prev) => prev.filter((item) => item.id !== id));
    });
  };

  const clearError = () => setError(null);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        loading,
        loadingText,
        error,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        clearError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}