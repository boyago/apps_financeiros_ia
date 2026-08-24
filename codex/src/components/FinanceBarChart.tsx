import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { formatCurrency } from '../utils/formatters';

type Props = {
  income: number;
  expense: number;
};

const CHART_HEIGHT = 164;

export function FinanceBarChart({ income, expense }: Props) {
  const maximum = Math.max(income, expense, 1);
  const incomeHeight = income > 0 ? Math.max(12, (income / maximum) * CHART_HEIGHT) : 4;
  const expenseHeight = expense > 0 ? Math.max(12, (expense / maximum) * CHART_HEIGHT) : 4;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>COMPARATIVO</Text>
          <Text style={styles.title}>Entradas x saídas</Text>
        </View>
        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: colors.income }]} />
          <Text style={styles.legendText}>Entrada</Text>
          <View style={[styles.dot, { backgroundColor: colors.expense }]} />
          <Text style={styles.legendText}>Saída</Text>
        </View>
      </View>

      <View style={styles.chart}>
        <View style={styles.column}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
            {formatCurrency(income)}
          </Text>
          <View style={styles.barTrack}>
            <View style={[styles.bar, { height: incomeHeight, backgroundColor: colors.income }]} />
          </View>
          <Text style={styles.label}>Entradas</Text>
        </View>
        <View style={styles.column}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
            {formatCurrency(expense)}
          </Text>
          <View style={styles.barTrack}>
            <View style={[styles.bar, { height: expenseHeight, backgroundColor: colors.expense }]} />
          </View>
          <Text style={styles.label}>Saídas</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xl,
    gap: spacing.xl,
  },
  header: {
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  title: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    marginLeft: spacing.sm,
  },
  legendText: {
    color: colors.muted,
    fontSize: 12,
  },
  chart: {
    height: CHART_HEIGHT + 52,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  column: {
    width: '39%',
    alignItems: 'center',
  },
  value: {
    width: '100%',
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  barTrack: {
    height: CHART_HEIGHT,
    width: 66,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    marginTop: spacing.sm,
    marginBottom: -30,
  },
});
