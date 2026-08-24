import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../components/ScreenHeader';
import { TransactionForm } from '../../components/TransactionForm';
import { useFinance } from '../../context/FinanceContext';
import { colors, spacing } from '../../theme';
import { TransactionDraft } from '../../types/finance';
import { MainTabParamList } from '../../types/navigation';

type Props = BottomTabScreenProps<MainTabParamList, 'Adicionar'>;

export function AddTransactionScreen({ navigation }: Props) {
  const { addTransaction } = useFinance();

  function handleSubmit(draft: TransactionDraft) {
    addTransaction(draft);
    Alert.alert('Tudo certo!', 'Sua movimentação foi cadastrada.', [
      { text: 'Ver movimentações', onPress: () => navigation.navigate('Movimentacoes') },
    ]);
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <ScreenHeader
            title="Nova movimentação"
            subtitle="Registre uma entrada ou saída em poucos passos."
          />
          <View style={styles.formCard}>
            <TransactionForm submitLabel="Cadastrar movimentação" onSubmit={handleSubmit} />
          </View>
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
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 125,
    gap: spacing.xxl,
  },
  formCard: {
    gap: spacing.xl,
  },
});
