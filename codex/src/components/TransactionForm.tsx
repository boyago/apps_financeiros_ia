import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from './AppButton';
import { FormField } from './FormField';
import { colors, radius, spacing } from '../theme';
import {
  CATEGORIES,
  Category,
  Transaction,
  TransactionDraft,
  TransactionType,
} from '../types/finance';
import { categoryMeta } from '../utils/categories';
import { isValidISODate, parseCurrencyInput } from '../utils/formatters';

type Props = {
  initialTransaction?: Transaction;
  submitLabel: string;
  onSubmit: (draft: TransactionDraft) => void;
};

type FormErrors = Partial<Record<'description' | 'amount' | 'date', string>>;

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function TransactionForm({ initialTransaction, submitLabel, onSubmit }: Props) {
  const [type, setType] = useState<TransactionType>(initialTransaction?.type ?? 'expense');
  const [description, setDescription] = useState(initialTransaction?.description ?? '');
  const [amount, setAmount] = useState(
    initialTransaction ? initialTransaction.amount.toFixed(2).replace('.', ',') : '',
  );
  const [category, setCategory] = useState<Category>(initialTransaction?.category ?? 'Alimentação');
  const [date, setDate] = useState(initialTransaction?.date ?? getToday());
  const [note, setNote] = useState(initialTransaction?.note ?? '');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!initialTransaction) return;
    setType(initialTransaction.type);
    setDescription(initialTransaction.description);
    setAmount(initialTransaction.amount.toFixed(2).replace('.', ','));
    setCategory(initialTransaction.category);
    setDate(initialTransaction.date);
    setNote(initialTransaction.note ?? '');
  }, [initialTransaction]);

  function resetForm() {
    setType('expense');
    setDescription('');
    setAmount('');
    setCategory('Alimentação');
    setDate(getToday());
    setNote('');
    setErrors({});
  }

  function handleSubmit() {
    const parsedAmount = parseCurrencyInput(amount);
    const nextErrors: FormErrors = {};

    if (!description.trim()) nextErrors.description = 'Informe uma descrição.';
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Informe um valor maior que zero.';
    }
    if (!isValidISODate(date)) nextErrors.date = 'Use uma data válida no formato AAAA-MM-DD.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      type,
      description: description.trim(),
      amount: parsedAmount,
      category,
      date,
      note: note.trim() || undefined,
    });

    if (!initialTransaction) resetForm();
  }

  return (
    <View style={styles.form}>
      <View style={styles.section}>
        <Text style={styles.label}>Tipo da movimentação</Text>
        <View style={styles.segmentedControl}>
          <TypeOption
            label="Entrada"
            icon="arrow-down-outline"
            selected={type === 'income'}
            color={colors.income}
            backgroundColor={colors.incomeSoft}
            onPress={() => setType('income')}
          />
          <TypeOption
            label="Saída"
            icon="arrow-up-outline"
            selected={type === 'expense'}
            color={colors.expense}
            backgroundColor={colors.expenseSoft}
            onPress={() => setType('expense')}
          />
        </View>
      </View>

      <FormField
        label="Descrição"
        icon="document-text-outline"
        placeholder="Ex.: Supermercado"
        value={description}
        onChangeText={(value) => {
          setDescription(value);
          if (errors.description) setErrors((current) => ({ ...current, description: undefined }));
        }}
        error={errors.description}
        returnKeyType="next"
      />

      <FormField
        label="Valor"
        icon="cash-outline"
        placeholder="0,00"
        value={amount}
        onChangeText={(value) => {
          setAmount(value);
          if (errors.amount) setErrors((current) => ({ ...current, amount: undefined }));
        }}
        error={errors.amount}
        keyboardType="decimal-pad"
      />

      <View style={styles.section}>
        <Text style={styles.label}>Categoria</Text>
        <View style={styles.categories}>
          {CATEGORIES.map((item) => {
            const selected = item === category;
            const meta = categoryMeta[item];
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setCategory(item)}
                style={[
                  styles.category,
                  selected && { borderColor: meta.color, backgroundColor: meta.background },
                ]}
              >
                <Ionicons name={meta.icon} size={17} color={selected ? meta.color : colors.muted} />
                <Text style={[styles.categoryText, selected && { color: meta.color }]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <FormField
        label="Data"
        icon="calendar-outline"
        placeholder="AAAA-MM-DD"
        value={date}
        onChangeText={(value) => {
          setDate(value);
          if (errors.date) setErrors((current) => ({ ...current, date: undefined }));
        }}
        error={errors.date}
        maxLength={10}
        keyboardType="numbers-and-punctuation"
      />

      <FormField
        label="Observação (opcional)"
        icon="chatbox-ellipses-outline"
        placeholder="Adicione mais detalhes"
        value={note}
        onChangeText={setNote}
        multiline
        maxLength={240}
      />

      <AppButton title={submitLabel} icon="checkmark-circle-outline" onPress={handleSubmit} />
    </View>
  );
}

type TypeOptionProps = {
  label: string;
  icon: 'arrow-down-outline' | 'arrow-up-outline';
  selected: boolean;
  color: string;
  backgroundColor: string;
  onPress: () => void;
};

function TypeOption({ label, icon, selected, color, backgroundColor, onPress }: TypeOptionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.typeOption, selected && { backgroundColor, borderColor: color }]}
    >
      <Ionicons name={icon} size={19} color={selected ? color : colors.muted} />
      <Text style={[styles.typeText, selected && { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.xl,
  },
  section: {
    gap: spacing.sm,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  segmentedControl: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  typeOption: {
    flex: 1,
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  typeText: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '700',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  category: {
    minHeight: 40,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
});
