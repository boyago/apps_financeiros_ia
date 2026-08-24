import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { getCategory } from '../data/categories';
import { formatCurrency, formatDate } from '../utils/format';

export default function TransactionItem({ item, onPress }) {
  const cat = getCategory(item.category);
  const income = item.type === 'income';
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconBox, { backgroundColor: cat.color + '22' }]}>
        <Ionicons name={cat.icon} size={22} color={cat.color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.desc} numberOfLines={1}>{item.description}</Text>
        <Text style={styles.meta}>{cat.name} • {formatDate(item.date)}</Text>
      </View>
      <Text style={[styles.amount, { color: income ? colors.income : colors.expense }]}>
        {income ? '+' : '-'} {formatCurrency(item.amount)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  desc: { fontSize: 15, fontWeight: '600', color: colors.text },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  amount: { fontSize: 15, fontWeight: '700', marginLeft: spacing.sm },
});
