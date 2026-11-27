import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function CartTab() {
  // Same shared state as ShopTab: changes appear here instantly
  const { cart, removeFromCart, loading, loadingText, totalItems, totalPrice } =
    useContext(AppContext);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Cart</Text>

      {loading && <Text style={styles.loading}>{loadingText}</Text>}

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty. Add something from the Shop tab.</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>
                    {item.qty} x ₱{item.price.toFixed(2)}
                  </Text>
                </View>
                <TouchableOpacity
                  style={[styles.button, loading && styles.buttonDisabled]}
                  onPress={() => removeFromCart(item.id)}
                  disabled={loading}
                >
                  <Text style={styles.buttonText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <View style={styles.totalBox}>
            <Text style={styles.total}>
              {totalItems} items | Total: ₱ {totalPrice.toFixed(2)}
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 16, backgroundColor: '#f2f4f8' },
  heading: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  loading: { fontSize: 16, color: '#1d6fd8', marginBottom: 8 },
  empty: { fontSize: 16, color: '#777', marginTop: 20 },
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
  button: { backgroundColor: '#e63946', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  buttonDisabled: { backgroundColor: '#f0a3a9' },
  buttonText: { color: '#fff', fontWeight: '600' },
  totalBox: { paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#ddd' },
  total: { fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});