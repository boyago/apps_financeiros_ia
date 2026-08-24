import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { FinanceBarChart } from '../../components/FinanceBarChart';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatCard } from '../../components/StatCard';
import { useFinance } from '../../context/FinanceContext';
import { colors, radius, shadow, spacing } from '../../theme';
import { Category } from '../../types/finance';
import { categoryMeta } from '../../utils/categories';
import { formatCurrency } from '../../utils/formatters';

export function ReportsScreen() {
  const { balance, totalIncome, totalExpense, transactions } = useFinance();
  const spendingPercentage = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;

  const expensesByCategory = Object.entries(
    transactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce<Partial<Record<Category, number>>>((result, transaction) => {
        result[transaction.category] = (result[transaction.category] ?? 0) + transaction.amount;
        return result;
      }, {}),
  )
    .map(([category, value]) => ({ category: category as Category, value: value ?? 0 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 4);

  const largestExpense = expensesByCategory[0]?.value ?? 1;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Resumo financeiro"
          subtitle="Entenda rapidamente como está seu mês."
        />

        <View style={styles.balanceCard}>
          <View style={styles.balanceIcon}>
            <Ionicons name="analytics-outline" size={23} color={colors.accent} />
          </View>
          <Text style={styles.balanceLabel}>SALDO CONSOLIDADO</Text>
          <Text numberOfLines={1} adjustsFontSizeToFit style={styles.balanceValue}>
            {formatCurrency(balance)}
          </Text>
          <Text style={styles.balanceHint}>Entradas menos despesas registradas</Text>
        </View>

        <View style={styles.statsRow}>
          <StatCard
            label="Total de receitas"
            value={formatCurrency(totalIncome)}
            icon="trending-up-outline"
            tone="income"
          />
          <StatCard
            label="Total de despesas"
            value={formatCurrency(totalExpense)}
            icon="trending-down-outline"
            tone="expense"
          />
        </View>

        <FinanceBarChart income={totalIncome} expense={totalExpense} />

        <View style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <View>
              <Text style={styles.insightEyebrow}>COMPROMETIMENTO</Text>
              <Text style={styles.insightTitle}>Uso das receitas</Text>
            </View>
            <Text style={styles.percentage}>{spendingPercentage.toFixed(0)}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progress,
                {
                  width: `${Math.min(spendingPercentage, 100)}%`,
                  backgroundColor: spendingPercentage > 80 ? colors.expense : colors.accent,
                },
              ]}
            />
          </View>
          <Text style={styles.insightText}>
            {spendingPercentage <= 70
              ? 'Boa margem: suas despesas estão abaixo de 70% das receitas.'
              : 'Atenção: vale revisar as categorias com maior gasto.'}
          </Text>
        </View>

        <View style={styles.categoriesCard}>
          <Text style={styles.categoriesTitle}>Maiores despesas por categoria</Text>
          <View style={styles.categoryList}>
            {expensesByCategory.map((item) => {
              const meta = categoryMeta[item.category];
              return (
                <View key={item.category} style={styles.categoryRow}>
                  <View style={[styles.categoryIcon, { backgroundColor: meta.background }]}> 
                    <Ionicons name={meta.icon} size={18} color={meta.color} />
                  </View>
                  <View style={styles.categoryInfo}>
                    <View style={styles.categoryCopy}>
                      <Text style={styles.categoryName}>{item.category}</Text>
                      <Text style={styles.categoryValue}>{formatCurrency(item.value)}</Text>
                    </View>
                    <View style={styles.smallTrack}>
                      <View
                        style={[
                          styles.smallProgress,
                          { width: `${(item.value / largestExpense) * 100}%`, backgroundColor: meta.color },
                        ]}
                      />
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: 122,
    gap: spacing.xxl,
  },
  balanceCard: {
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    padding: spacing.xl,
    gap: spacing.sm,
    ...shadow,
  },
  balanceIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: 'rgba(72, 213, 151, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  balanceLabel: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.15,
  },
  balanceValue: {
    color: colors.white,
    fontSize: 31,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  balanceHint: {
    color: '#C8D5E0',
    fontSize: 12,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  insightCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xl,
    gap: spacing.lg,
    ...shadow,
  },
  insightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  insightEyebrow: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  insightTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  percentage: {
    color: colors.primary,
    fontSize: 27,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    borderRadius: radius.pill,
  },
  insightText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  categoriesCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xl,
    gap: spacing.xl,
    ...shadow,
  },
  categoriesTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  categoryList: {
    gap: spacing.lg,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryInfo: {
    flex: 1,
    gap: spacing.sm,
  },
  categoryCopy: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  categoryName: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  categoryValue: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
  },
  smallTrack: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  smallProgress: {
    height: '100%',
    borderRadius: radius.pill,
  },
});
