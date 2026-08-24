import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { colors, spacing, radius } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import TransactionItem from '../components/TransactionItem';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';
import { formatCurrency } from '../utils/format';

const FILTERS = [
  { id: 'all', name: 'Todas', icon: 'list-outline' },
  { id: 'income', name: 'Entradas', icon: 'arrow-down-circle-outline', color: colors.income },
  { id: 'expense', name: 'Saídas', icon: 'arrow-up-circle-outline', color: colors.expense },
];

export default function TransactionsScreen({ navigation }) {
  const { transactions, deleteTransaction } = useApp();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const data = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter(
      (t) =>
        (filter === 'all' || t.type === filter) &&
        (!q || t.description.toLowerCase().includes(q))
    );
  }, [transactions, filter, search]);

  const total = data.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);

  const openEdit = (item) =>
    navigation.navigate('Adicionar', { screen: 'Form', params: { transaction: item } });

  const onItemPress = (item) =>
    Alert.alert(item.description, 'O que deseja fazer?', [
      { text: 'Editar', onPress: () => openEdit(item) },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () =>
          Alert.alert('Excluir', 'Tem certeza que deseja excluir esta movimentação?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Excluir', style: 'destructive', onPress: () => deleteTransaction(item.id) },
          ]),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Movimentações" subtitle={`${data.length} registro(s)`} />

        <Input
          icon="search-outline"
          placeholder="Buscar por descrição"
          value={search}
          onChangeText={setSearch}
          style={{ marginBottom: spacing.sm }}
        />

        <View style={styles.filters}>
          {FILTERS.map((f) => {
            const active = f.id === filter;
            const tint = f.color || colors.primary;
            return (
              <TouchableOpacity
                key={f.id}
                onPress={() => setFilter(f.id)}
                style={[styles.filterBtn, active && { backgroundColor: tint, borderColor: tint }]}
              >
                <Ionicons name={f.icon} size={16} color={active ? colors.white : tint} />
                <Text style={[styles.filterText, active && { color: colors.white }]}>{f.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total do filtro</Text>
          <Text style={[styles.totalValue, { color: total >= 0 ? colors.income : colors.expense }]}>
            {formatCurrency(total)}
          </Text>
        </View>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TransactionItem item={item} onPress={() => onItemPress(item)} />}
          contentContainerStyle={{ paddingBottom: spacing.xl }}
          ListEmptyComponent={<EmptyState title="Nenhuma movimentação encontrada" />}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.md },
  filters: { flexDirection: 'row', gap: 8, marginBottom: spacing.sm },
  filterBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  filterText: { fontSize: 13, fontWeight: '600', color: colors.text },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: spacing.sm,
  },
  totalLabel: { fontSize: 13, color: colors.textSecondary },
  totalValue: { fontSize: 14, fontWeight: '700' },
});
