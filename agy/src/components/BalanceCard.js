import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/formatters';

export default function BalanceCard({ saldo, entradas, saidas }) {
  return (
    <LinearGradient
      colors={['#5B5FEF', '#8B8EFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.header}>
        <Ionicons name="wallet-outline" size={28} color="#fff" />
        <Text style={styles.title}>Saldo Atual</Text>
      </View>
      <Text style={styles.balance}>{formatCurrency(saldo)}</Text>
      <View style={styles.row}>
        <View style={styles.item}>
          <View style={styles.iconRow}>
            <Ionicons name="arrow-up-circle" size={20} color="#A5FFCE" />
            <Text style={styles.label}>Entradas</Text>
          </View>
          <Text style={styles.value}>{formatCurrency(entradas)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.item}>
          <View style={styles.iconRow}>
            <Ionicons name="arrow-down-circle" size={20} color="#FFB4B4" />
            <Text style={styles.label}>Saídas</Text>
          </View>
          <Text style={styles.value}>{formatCurrency(saidas)}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 20,
    marginTop: 10,
    elevation: 8,
    shadowColor: '#5B5FEF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 16,
    fontWeight: '500',
  },
  balance: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 14,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  label: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
  },
  value: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
});
