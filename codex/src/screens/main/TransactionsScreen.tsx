import { useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../../components/EmptyState';
import { FilterChips } from '../../components/FilterChips';
import { ScreenHeader } from '../../components/ScreenHeader';
import { TransactionItem } from '../../components/TransactionItem';
import { useFinance } from '../../context/FinanceContext';
import { colors, radius, shadow, spacing } from '../../theme';
import { TransactionFilter } from '../../types/finance';
import { AppStackParamList, MainTabParamList } from '../../types/navigation';

type Props = BottomTabScreenProps<MainTabParamList, 'Movimentacoes'>;

export function TransactionsScreen({ navigation }: Props) {
  const { transactions, deleteTransaction } = useFinance();
  const [filter, setFilter] = useState<TransactionFilter>('all');
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<AppStackParamList>>();

  const filteredTransactions = useMemo(
    () =>
      filter === 'all'
        ? transactions
        : transactions.filter((transaction) => transaction.type === filter),
    [filter, transactions],
  );

  function handleDelete(id: string, description: string) {
    Alert.alert(
      'Excluir movimentação?',
      `“${description}” será removida do seu histórico.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => deleteTransaction(id) },
      ],
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
        ListHeaderComponent={
          <View style={styles.headerContent}>
            <ScreenHeader
              title="Movimentações"
              subtitle="Consulte, edite ou exclua seus registros."
            />
            <FilterChips value={filter} onChange={setFilter} />
            <View style={styles.countRow}>
              <Text style={styles.count}>{filteredTransactions.length} registros</Text>
              <Text style={styles.order}>Mais recentes primeiro</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Nenhuma movimentação"
            message="Não há registros para este filtro. Use a aba Adicionar para criar um novo."
          />
        }
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <TransactionItem
              transaction={item}
              onEdit={() =>
                rootNavigation?.navigate('EditarMovimentacao', { transactionId: item.id })
              }
              onDelete={() => handleDelete(item.id, item.description)}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 116,
  },
  headerContent: {
    gap: spacing.xl,
    marginBottom: spacing.md,
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  count: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  order: {
    color: colors.muted,
    fontSize: 11,
  },
  itemCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...shadow,
  },
  itemSeparator: {
    height: spacing.md,
  },
});
