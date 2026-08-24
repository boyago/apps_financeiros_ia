import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/colors';
import { useApp } from '../contexts/AppContext';
import CategoryPicker from '../components/CategoryPicker';

export default function AddTransactionScreen({ route, navigation }) {
  const { addTransaction, updateTransaction } = useApp();
  const editItem = route?.params?.transaction;
  const isEditing = !!editItem;

  const [type, setType] = useState('saida');
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState('Outros');
  const [date, setDate] = useState('');
  const [observation, setObservation] = useState('');

  useEffect(() => {
    if (editItem) {
      setType(editItem.type);
      setDescription(editItem.description);
      setValue(editItem.value.toString());
      setCategory(editItem.category);
      setDate(editItem.date);
      setObservation(editItem.observation || '');
    }
  }, [editItem]);

  useEffect(() => {
    if (!isEditing) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      setDate(`${yyyy}-${mm}-${dd}`);
    }
  }, [isEditing]);

  const resetForm = () => {
    setType('saida');
    setDescription('');
    setValue('');
    setCategory('Outros');
    setObservation('');
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
  };

  const handleSave = () => {
    if (!description.trim()) {
      Alert.alert('Atenção', 'Informe a descrição.');
      return;
    }
    const numValue = parseFloat(value);
    if (!value || isNaN(numValue) || numValue <= 0) {
      Alert.alert('Atenção', 'Informe um valor válido.');
      return;
    }
    if (!date.trim()) {
      Alert.alert('Atenção', 'Informe a data.');
      return;
    }

    const transactionData = {
      type,
      description: description.trim(),
      value: numValue,
      category,
      date,
      observation: observation.trim(),
    };

    if (isEditing) {
      updateTransaction(editItem.id, transactionData);
      Alert.alert('Sucesso', 'Movimentação atualizada!');
    } else {
      addTransaction(transactionData);
      Alert.alert('Sucesso', 'Movimentação cadastrada!');
      resetForm();
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {isEditing ? 'Editar Movimentação' : 'Nova Movimentação'}
          </Text>
        </View>

        {/* Tipo */}
        <Text style={styles.label}>Tipo</Text>
        <View style={styles.typeRow}>
          <TouchableOpacity
            style={[
              styles.typeBtn,
              type === 'entrada' && { backgroundColor: Colors.secondary + '18', borderColor: Colors.secondary },
            ]}
            onPress={() => setType('entrada')}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-up-circle"
              size={22}
              color={type === 'entrada' ? Colors.secondary : Colors.textSecondary}
            />
            <Text
              style={[
                styles.typeBtnText,
                type === 'entrada' && { color: Colors.secondary, fontWeight: '700' },
              ]}
            >
              Entrada
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.typeBtn,
              type === 'saida' && { backgroundColor: Colors.danger + '18', borderColor: Colors.danger },
            ]}
            onPress={() => setType('saida')}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-down-circle"
              size={22}
              color={type === 'saida' ? Colors.danger : Colors.textSecondary}
            />
            <Text
              style={[
                styles.typeBtnText,
                type === 'saida' && { color: Colors.danger, fontWeight: '700' },
              ]}
            >
              Saída
            </Text>
          </TouchableOpacity>
        </View>

        {/* Descrição */}
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Supermercado"
          placeholderTextColor={Colors.textLight}
          value={description}
          onChangeText={setDescription}
        />

        {/* Valor */}
        <Text style={styles.label}>Valor (R$)</Text>
        <TextInput
          style={styles.input}
          placeholder="0,00"
          placeholderTextColor={Colors.textLight}
          keyboardType="numeric"
          value={value}
          onChangeText={setValue}
        />

        {/* Categoria */}
        <Text style={styles.label}>Categoria</Text>
        <CategoryPicker selected={category} onSelect={setCategory} />

        {/* Data */}
        <Text style={[styles.label, { marginTop: 16 }]}>Data</Text>
        <TextInput
          style={styles.input}
          placeholder="AAAA-MM-DD"
          placeholderTextColor={Colors.textLight}
          value={date}
          onChangeText={setDate}
        />

        {/* Observação */}
        <Text style={styles.label}>Observação (opcional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Alguma observação..."
          placeholderTextColor={Colors.textLight}
          value={observation}
          onChangeText={setObservation}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />

        {/* Botão Salvar */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
          <Ionicons name="checkmark-circle" size={22} color="#fff" />
          <Text style={styles.saveBtnText}>
            {isEditing ? 'Atualizar' : 'Cadastrar'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    marginTop: 8,
    paddingHorizontal: 20,
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: Colors.text,
    marginHorizontal: 20,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  textArea: {
    height: 80,
    paddingTop: 14,
  },
  typeRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 4,
  },
  typeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  typeBtnText: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 14,
    elevation: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
