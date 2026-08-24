import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '../../components/AppButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatCard } from '../../components/StatCard';
import { TransactionItem } from '../../components/TransactionItem';
import { useFinance } from '../../context/FinanceContext';
import { colors, radius, shadow, spacing } from '../../theme';
import { MainTabParamList } from '../../types/navigation';
import { formatCurrency } from '../../utils/formatters';

type Props = BottomTabScreenProps<MainTabParamList, 'Inicio'>;

export function DashboardScreen({ navigation }: Props) {
  const { balance, totalIncome, totalExpense, transactions } = useFinance();
  const hasPositiveBalance = balance >= 0;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <ScreenHeader
          title="Olá, Alexandre"
          subtitle="Aqui está o resumo da sua vida financeira."
          action={
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
          }
        />

        <View style={styles.balanceCard}>
          <View style={styles.balanceCopy}>
            <View style={styles.balanceLabelRow}>
              <Ionicons name="wallet-outline" size={17} color={colors.accent} />
              <Text style={styles.balanceLabel}>Saldo atual</Text>
            </View>
            <Text numberOfLines={1} adjustsFontSizeToFit style={styles.balanceValue}>
              {formatCurrency(balance)}
            </Text>
            <View
              style={[
                styles.statusPill,
                !hasPositiveBalance && { backgroundColor: colors.expense },
              ]}
            >
              <Ionicons
                name={hasPositiveBalance ? 'trending-up-outline' : 'trending-down-outline'}
                size={14}
                color={hasPositiveBalance ? colors.primary : colors.white}
              />
              <Text style={[styles.statusText, !hasPositiveBalance && { color: colors.white }]}> 
                {hasPositiveBalance ? 'Seu saldo está positivo' : 'Suas saídas superam as entradas'}
              </Text>
            </View>
          </View>
          <Image
            source={require('../../../assets/images/finance-illustration.png')}
            resizeMode="contain"
            style={styles.illustration}
          />
        </View>

        <View style={styles.statsRow}>
          <StatCard
            label="Total de entradas"
            value={formatCurrency(totalIncome)}
            icon="arrow-down-outline"
            tone="income"
          />
          <StatCard
            label="Total de saídas"
            value={formatCurrency(totalExpense)}
            icon="arrow-up-outline"
            tone="expense"
          />
        </View>

        <AppButton
          title="Nova movimentação"
          icon="add-circle-outline"
          onPress={() => navigation.navigate('Adicionar')}
        />

        <View style={styles.listSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Últimas movimentações</Text>
              <Text style={styles.sectionSubtitle}>Atividades mais recentes</Text>
            </View>
            <Pressable onPress={() => navigation.navigate('Movimentacoes')} hitSlop={8}>
              <Text style={styles.seeAll}>Ver todas</Text>
            </Pressable>
          </View>
          <View style={styles.transactionsCard}>
            {transactions.slice(0, 5).map((transaction, index) => (
              <View key={transaction.id}>
                <TransactionItem transaction={transaction} compact />
                {index < Math.min(transactions.length, 5) - 1 ? <View style={styles.divider} /> : null}
              </View>
            ))}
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
    paddingBottom: 118,
    gap: spacing.xxl,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.accent,
    fontSize: 18,
    fontWeight: '800',
  },
  balanceCard: {
    minHeight: 207,
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    padding: spacing.xl,
    overflow: 'hidden',
    justifyContent: 'center',
    ...shadow,
  },
  balanceCopy: {
    width: '63%',
    zIndex: 1,
    gap: spacing.md,
  },
  balanceLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  balanceLabel: {
    color: '#C8D5E0',
    fontSize: 14,
    fontWeight: '600',
  },
  balanceValue: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  statusPill: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    paddingVertical: 7,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  illustration: {
    position: 'absolute',
    width: 185,
    height: 185,
    right: -31,
    bottom: -10,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  listSection: {
    gap: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  seeAll: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  transactionsCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xs,
    ...shadow,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.md,
  },
});
