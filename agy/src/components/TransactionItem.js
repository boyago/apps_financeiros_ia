import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/colors';
import { CATEGORIES } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function TransactionItem({ item, onEdit, onDelete, showActions = false }) {
  const isEntrada = item.type === 'entrada';
  const cat = CATEGORIES.find((c) => c.name === item.category) || CATEGORIES[7];

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: cat.color + '18' }]}>
        <Ionicons name={cat.icon} size={22} color={cat.color} />
      </View>
      <View style={styles.info}>
        <Text style={styles.description} numberOfLines={1}>{item.description}</Text>
        <Text style={styles.meta}>{item.category} • {formatDate(item.date)}</Text>
      </View>
      <View style={styles.rightSection}>
        <Text style={[styles.amount, { color: isEntrada ? Colors.secondary : Colors.danger }]}>
          {isEntrada ? '+' : '-'} {formatCurrency(item.value)}
        </Text>
        {showActions && (
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => onEdit && onEdit(item)} style={styles.actionBtn}>
              <Ionicons name="create-outline" size={18} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete && onDelete(item.id)} style={styles.actionBtn}>
              <Ionicons name="trash-outline" size={18} color={Colors.danger} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 20,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  description: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 3,
  },
  meta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 8,
  },
  actionBtn: {
    padding: 4,
  },
});
