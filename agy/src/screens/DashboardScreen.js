import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import Colors from '../theme/colors';
import { useApp } from '../contexts/AppContext';
import BalanceCard from '../components/BalanceCard';
import TransactionItem from '../components/TransactionItem';

export default function DashboardScreen({ navigation }) {
  const { user, transactions, summary } = useApp();
  const recentTransactions = transactions.slice(0, 5);

  const renderHeader = () => (
    <View>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {user.name}! 👋</Text>
          <Text style={styles.subGreeting}>Aqui está seu resumo financeiro</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Card de Saldo */}
      <BalanceCard
        saldo={summary.saldo}
        entradas={summary.entradas}
        saidas={summary.saidas}
      />

      {/* Ilustração Financeira */}
      <View style={styles.illustrationSection}>
        <View style={styles.illustrationCard}>
          <View style={styles.illustrationLeft}>
            <Text style={styles.illustrationTitle}>Dica do Dia 💡</Text>
            <Text style={styles.illustrationText}>
              Acompanhe seus gastos diariamente para manter suas finanças sob controle.
            </Text>
          </View>
          <View style={styles.illustrationRight}>
            <View style={styles.miniChart}>
              <View style={[styles.miniBar, { height: 40, backgroundColor: Colors.secondary }]} />
              <View style={[styles.miniBar, { height: 28, backgroundColor: Colors.danger }]} />
              <View style={[styles.miniBar, { height: 50, backgroundColor: Colors.secondary }]} />
              <View style={[styles.miniBar, { height: 20, backgroundColor: Colors.warning }]} />
            </View>
          </View>
        </View>
      </View>

      {/* Título da seção */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Últimas Movimentações</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Movimentações')}>
          <Text style={styles.seeAll}>Ver tudo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="receipt-outline" size={48} color={Colors.textLight} />
      <Text style={styles.emptyText}>Nenhuma movimentação ainda</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <FlatList
        data={recentTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TransactionItem item={item} />}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
  },
  subGreeting: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  illustrationSection: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  illustrationCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  illustrationLeft: {
    flex: 1,
    marginRight: 12,
  },
  illustrationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  illustrationText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  illustrationRight: {
    justifyContent: 'center',
  },
  miniChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 55,
  },
  miniBar: {
    width: 14,
    borderRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textLight,
    marginTop: 10,
  },
});
