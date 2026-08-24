import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../theme';
import SummaryCard from '../components/SummaryCard';
import Card from '../components/Card';
import TransactionItem from '../components/TransactionItem';
import EmptyState from '../components/EmptyState';
import { DashboardIllustration } from '../components/Illustrations';

export default function DashboardScreen({ navigation }) {
  const { user, totals, transactions } = useApp();
  const recent = transactions.slice(0, 5);

  const openEdit = (item) =>
    navigation.navigate('Adicionar', { screen: 'Form', params: { transaction: item } });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, {user?.name || 'usuário'} 👋</Text>
            <Text style={styles.sub}>Aqui está o resumo das suas finanças</Text>
          </View>
          <TouchableOpacity style={styles.bell} onPress={() => navigation.navigate('Perfil')}>
            <Ionicons name="person-circle-outline" size={30} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <SummaryCard balance={totals.balance} income={totals.income} expense={totals.expense} />

        <Card style={styles.tipCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Acompanhe seus gastos</Text>
            <Text style={styles.tipText}>
              Registre cada movimentação e veja para onde seu dinheiro está indo.
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Relatórios')} style={styles.tipLink}>
              <Text style={styles.tipLinkText}>Ver relatórios</Text>
              <Ionicons name="arrow-forward" size={14} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <DashboardIllustration />
        </Card>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Últimas movimentações</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Movimentações')}>
            <Text style={styles.seeAll}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        {recent.length === 0 ? (
          <EmptyState title="Nenhuma movimentação" subtitle="Toque em + para adicionar a primeira." />
        ) : (
          recent.map((item) => <TransactionItem key={item.id} item={item} onPress={() => openEdit(item)} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  greeting: { fontSize: 22, fontWeight: '800', color: colors.text },
  sub: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  bell: { padding: 4 },
  tipCard: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md, gap: spacing.sm },
  tipTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  tipText: { fontSize: 12, color: colors.textSecondary, marginTop: 4, lineHeight: 17 },
  tipLink: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  tipLinkText: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  seeAll: { color: colors.primary, fontWeight: '600', fontSize: 13 },
});
