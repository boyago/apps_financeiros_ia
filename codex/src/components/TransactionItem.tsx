import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { Transaction } from '../types/finance';
import { categoryMeta } from '../utils/categories';
import { formatCurrency, formatDate } from '../utils/formatters';

type Props = {
  transaction: Transaction;
  onEdit?: () => void;
  onDelete?: () => void;
  compact?: boolean;
};

export function TransactionItem({ transaction, onEdit, onDelete, compact = false }: Props) {
  const meta = categoryMeta[transaction.category];
  const isIncome = transaction.type === 'income';

  return (
    <Pressable
      disabled={!onEdit}
      onPress={onEdit}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={[styles.icon, { backgroundColor: meta.background }]}> 
        <Ionicons name={meta.icon} color={meta.color} size={21} />
      </View>
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.description}>
          {transaction.description}
        </Text>
        <Text style={styles.meta}>
          {transaction.category} · {formatDate(transaction.date)}
        </Text>
      </View>
      <View style={styles.valueArea}>
        <Text style={[styles.amount, { color: isIncome ? colors.income : colors.expense }]}> 
          {isIncome ? '+ ' : '- '}
          {formatCurrency(transaction.amount)}
        </Text>
        {!compact && (onEdit || onDelete) ? (
          <View style={styles.actions}>
            {onEdit ? (
              <Pressable accessibilityLabel="Editar movimentação" hitSlop={8} onPress={onEdit}>
                <Ionicons name="create-outline" size={19} color={colors.muted} />
              </Pressable>
            ) : null}
            {onDelete ? (
              <Pressable accessibilityLabel="Excluir movimentação" hitSlop={8} onPress={onDelete}>
                <Ionicons name="trash-outline" size={18} color={colors.expense} />
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  pressed: {
    opacity: 0.75,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 5,
  },
  description: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
  },
  valueArea: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  amount: {
    fontSize: 13,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
