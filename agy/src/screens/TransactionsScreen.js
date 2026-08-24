import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/colors';
import { useApp } from '../contexts/AppContext';
import TransactionItem from '../components/TransactionItem';
import FilterBar from '../components/FilterBar';

export default function TransactionsScreen({ navigation }) {
  const { transactions, deleteTransaction } = useApp();
  const [filter, setFilter] = useState('todos');

  const filteredTransactions = useMemo(() => {
    if (filter === 'todos') return transactions;
    return transactions.filter((t) => t.type === filter);
  }, [transactions, filter]);

  const handleEdit = (item) => {
    navigation.navigate('Adicionar', { transaction: item });
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Excluir Movimentação',
      'Tem certeza que deseja excluir esta movimentação?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={48} color={Colors.textLight} />
      <Text style={styles.emptyText}>Nenhuma movimentação encontrada</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Movimentações</Text>
        <Text style={styles.count}>{filteredTransactions.length} itens</Text>
      </View>

      <FilterBar active={filter} onChange={setFilter} />

      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TransactionItem
            item={item}
            showActions
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  count: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textLight,
    marginTop: 10,
  },
});
