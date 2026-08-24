import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import { colors, spacing, radius } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Input from '../components/Input';
import SelectChips from '../components/SelectChips';
import PrimaryButton from '../components/PrimaryButton';
import { formatDate, parseAmount } from '../utils/format';

const TYPES = [
  { id: 'income', name: 'Entrada', icon: 'arrow-down-circle-outline', color: colors.income },
  { id: 'expense', name: 'Saída', icon: 'arrow-up-circle-outline', color: colors.expense },
];

const emptyForm = () => ({
  type: 'expense',
  description: '',
  amount: '',
  category: 'alimentacao',
  date: new Date(),
  note: '',
});

export default function TransactionFormScreen({ route, navigation }) {
  const editing = route.params?.transaction;
  const { addTransaction, updateTransaction, deleteTransaction } = useApp();
  const [form, setForm] = useState(emptyForm());
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        type: editing.type,
        description: editing.description,
        amount: String(editing.amount).replace('.', ','),
        category: editing.category,
        date: new Date(editing.date),
        note: editing.note || '',
      });
    } else {
      setForm(emptyForm());
    }
  }, [editing]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const reset = () => {
    setForm(emptyForm());
    navigation.setParams({ transaction: undefined });
  };

  const handleSave = () => {
    const amount = parseAmount(form.amount);
    if (!form.description.trim()) return Alert.alert('Atenção', 'Informe a descrição.');
    if (amount <= 0) return Alert.alert('Atenção', 'Informe um valor maior que zero.');

    const payload = {
      type: form.type,
      description: form.description.trim(),
      amount,
      category: form.category,
      date: form.date.toISOString(),
      note: form.note.trim(),
    };

    if (editing) {
      updateTransaction(editing.id, payload);
    } else {
      addTransaction(payload);
    }
    reset();
    navigation.navigate('Movimentações');
  };

  const handleDelete = () =>
    Alert.alert('Excluir', 'Tem certeza que deseja excluir esta movimentação?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          deleteTransaction(editing.id);
          reset();
          navigation.navigate('Movimentações');
        },
      },
    ]);

  const onDateChange = (_, selected) => {
    setShowPicker(Platform.OS === 'ios');
    if (selected) set('date')(selected);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <ScreenHeader
            title={editing ? 'Editar movimentação' : 'Nova movimentação'}
            subtitle={editing ? 'Altere os dados abaixo' : 'Preencha os dados abaixo'}
            right={
              editing ? (
                <TouchableOpacity onPress={reset} style={styles.cancelBtn}>
                  <Ionicons name="close" size={22} color={colors.textSecondary} />
                </TouchableOpacity>
              ) : null
            }
          />

          <SelectChips label="Tipo" options={TYPES} value={form.type} onChange={set('type')} scroll={false} />

          <Input
            label="Descrição"
            icon="create-outline"
            placeholder="Ex.: Supermercado"
            value={form.description}
            onChangeText={set('description')}
          />

          <Input
            label="Valor (R$)"
            icon="cash-outline"
            placeholder="0,00"
            keyboardType="decimal-pad"
            value={form.amount}
            onChangeText={set('amount')}
          />

          <SelectChips label="Categoria" options={CATEGORIES} value={form.category} onChange={set('category')} />

          <Text style={styles.label}>Data</Text>
          <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPicker(true)}>
            <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.dateText}>{formatDate(form.date)}</Text>
          </TouchableOpacity>
          {showPicker && (
            <DateTimePicker
              value={form.date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onDateChange}
              maximumDate={new Date(2100, 0, 1)}
            />
          )}

          <Input
            label="Observação (opcional)"
            icon="chatbox-ellipses-outline"
            placeholder="Algum detalhe adicional"
            multiline
            value={form.note}
            onChangeText={set('note')}
          />

          <PrimaryButton title={editing ? 'Salvar alterações' : 'Cadastrar'} onPress={handleSave} />
          {editing ? (
            <PrimaryButton title="Excluir" variant="danger" onPress={handleDelete} style={{ marginTop: spacing.sm }} />
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  cancelBtn: { padding: 6 },
  label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, marginBottom: 6 },
  dateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 13,
    marginBottom: spacing.md,
  },
  dateText: { fontSize: 15, color: colors.text },
});
