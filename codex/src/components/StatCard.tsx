import { ComponentProps } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow, spacing } from '../theme';

type Props = {
  label: string;
  value: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  tone: 'income' | 'expense';
  style?: ViewStyle;
};

export function StatCard({ label, value, icon, tone, style }: Props) {
  const color = tone === 'income' ? colors.income : colors.expense;
  const backgroundColor = tone === 'income' ? colors.incomeSoft : colors.expenseSoft;

  return (
    <View style={[styles.card, style]}>
      <View style={[styles.icon, { backgroundColor }]}>
        <Ionicons name={icon} size={19} color={color} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 145,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadow,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  value: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
});
