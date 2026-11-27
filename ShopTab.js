import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

const PRODUCTS = [
  { id: 1, name: 'Apple', emoji: '🍎', price: 20 },
  { id: 2, name: 'Bread', emoji: '🍞', price: 60 },
  { id: 3, name: 'Milk', emoji: '🥛', price: 15 },
  { id: 4, name: 'Eggs', emoji: '🥚', price: 10 },
  { id: 5, name: 'Cheese', emoji: '🧀', price: 100 },
];

export default function ShopTab() {
  // Read and update the shared data directly from context (no props passed down)
  const { addToCart, loading, loadingText, error, clearError, totalItems } =
    useContext(AppContext);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Shop</Text>
      <Text style={styles.sub}>Items in cart: {totalItems}</Text>

      {loading && <Text style={styles.loading}>{loadingText}</Text>}

      {error && (
        <TouchableOpacity onPress={clearError}>
          <Text style={styles.error}>{error} (tap to dismiss)</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₱{item.price.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={() => addToCart(item)}
              disabled={loading}
            >
              <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 16, backgroundColor: '#f2f4f8' },
  heading: { fontSize: 26, fontWeight: 'bold' },
  sub: { fontSize: 14, color: '#555', marginBottom: 10 },
  loading: { fontSize: 16, color: '#1d6fd8', marginBottom: 8 },
  error: { fontSize: 14, color: '#c0392b', marginBottom: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  emoji: { fontSize: 34, marginRight: 14 },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 14, color: '#777' },
  button: { backgroundColor: '#2a9d8f', paddingVertical: 8, paddingHorizontal: 18, borderRadius: 8 },
  buttonDisabled: { backgroundColor: '#9bcfc9' },
  buttonText: { color: '#fff', fontWeight: '600' },
});