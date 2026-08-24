import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../components/AppButton';
import { EmptyState } from '../../components/EmptyState';
import { TransactionForm } from '../../components/TransactionForm';
import { useFinance } from '../../context/FinanceContext';
import { colors, spacing } from '../../theme';
import { TransactionDraft } from '../../types/finance';
import { AppStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<AppStackParamList, 'EditarMovimentacao'>;

export function EditTransactionScreen({ route, navigation }: Props) {
  const { getTransaction, updateTransaction, deleteTransaction } = useFinance();
  const transaction = getTransaction(route.params.transactionId);

  if (!transaction) {
    return (
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        <View style={styles.notFound}>
          <EmptyState
            title="Movimentação não encontrada"
            message="Este registro pode ter sido removido. Volte para atualizar sua lista."
          />
          <AppButton title="Voltar" onPress={() => navigation.goBack()} />
        </View>
      </SafeAreaView>
    );
  }

  const transactionId = transaction.id;

  function handleUpdate(draft: TransactionDraft) {
    updateTransaction(transactionId, draft);
    Alert.alert('Alterações salvas', 'A movimentação foi atualizada com sucesso.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  }

  function handleDelete() {
    Alert.alert('Excluir movimentação?', 'Esta ação removerá o registro do seu histórico.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          deleteTransaction(transactionId);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <View style={styles.copy}>
            <Text style={styles.title}>Editar movimentação</Text>
            <Text style={styles.subtitle}>Atualize os dados ou exclua este registro.</Text>
          </View>
          <TransactionForm
            initialTransaction={transaction}
            submitLabel="Salvar alterações"
            onSubmit={handleUpdate}
          />
          <AppButton
            title="Excluir movimentação"
            icon="trash-outline"
            variant="danger"
            onPress={handleDelete}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
    gap: spacing.xxl,
  },
  copy: {
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
  },
  notFound: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'center',
    gap: spacing.xl,
  },
});
