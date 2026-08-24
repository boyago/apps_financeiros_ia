import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, shadow } from '../theme';
import { formatCurrency } from '../utils/format';

export default function SummaryCard({ balance, income, expense }) {
  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.label}>Saldo atual</Text>
      <Text style={styles.balance}>{formatCurrency(balance)}</Text>
      <View style={styles.row}>
        <View style={styles.stat}>
          <View style={[styles.dot, { backgroundColor: '#4ADE80' }]}>
            <Ionicons name="arrow-down" size={14} color="#052E16" />
          </View>
          <View>
            <Text style={styles.statLabel}>Entradas</Text>
            <Text style={styles.statValue}>{formatCurrency(income)}</Text>
          </View>
        </View>
        <View style={styles.stat}>
          <View style={[styles.dot, { backgroundColor: '#FCA5A5' }]}>
            <Ionicons name="arrow-up" size={14} color="#450A0A" />
          </View>
          <View>
            <Text style={styles.statLabel}>Saídas</Text>
            <Text style={styles.statValue}>{formatCurrency(expense)}</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, padding: spacing.lg, ...shadow },
  label: { color: '#BFDBFE', fontSize: 13, fontWeight: '600' },
  balance: { color: colors.white, fontSize: 32, fontWeight: '800', marginVertical: 6 },
  row: { flexDirection: 'row', marginTop: spacing.md, gap: spacing.md },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  statLabel: { color: '#BFDBFE', fontSize: 12 },
  statValue: { color: colors.white, fontSize: 14, fontWeight: '700' },
});
