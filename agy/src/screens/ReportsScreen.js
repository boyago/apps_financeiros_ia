import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/colors';
import { useApp } from '../contexts/AppContext';
import { formatCurrency } from '../utils/formatters';
import { CATEGORIES } from '../data/mockData';
import SummaryCard from '../components/SummaryCard';
import SimpleBarChart from '../components/SimpleBarChart';

export default function ReportsScreen() {
  const { transactions, summary } = useApp();

  const categoryBreakdown = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'saida')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.value;
      });
    return Object.entries(map)
      .map(([name, total]) => {
        const cat = CATEGORIES.find((c) => c.name === name) || CATEGORIES[7];
        return { name, total, color: cat.color, icon: cat.icon };
      })
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  const maxCategoryValue = Math.max(...categoryBreakdown.map((c) => c.total), 1);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Relatórios</Text>
        <Text style={styles.subtitle}>Resumo financeiro geral</Text>
      </View>

      {/* Cards de Resumo */}
      <View style={styles.cardsRow}>
        <SummaryCard
          title="Saldo"
          value={formatCurrency(summary.saldo)}
          icon="wallet-outline"
          iconColor={Colors.primary}
        />
        <View style={{ width: 12 }} />
        <SummaryCard
          title="Receitas"
          value={formatCurrency(summary.entradas)}
          icon="arrow-up-circle-outline"
          iconColor={Colors.secondary}
        />
      </View>

      <View style={styles.cardsRowSingle}>
        <SummaryCard
          title="Despesas"
          value={formatCurrency(summary.saidas)}
          icon="arrow-down-circle-outline"
          iconColor={Colors.danger}
        />
      </View>

      {/* Gráfico */}
      <Text style={styles.sectionTitle}>Entradas vs Saídas</Text>
      <SimpleBarChart entradas={summary.entradas} saidas={summary.saidas} />

      {/* Gastos por Categoria */}
      <Text style={styles.sectionTitle}>Gastos por Categoria</Text>
      <View style={styles.categoryList}>
        {categoryBreakdown.map((item) => (
          <View key={item.name} style={styles.categoryItem}>
            <View style={styles.categoryLeft}>
              <View style={[styles.catIconWrap, { backgroundColor: item.color + '18' }]}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <View style={styles.catInfo}>
                <Text style={styles.catName}>{item.name}</Text>
                <Text style={styles.catValue}>{formatCurrency(item.total)}</Text>
              </View>
            </View>
            <View style={styles.catBarBg}>
              <View
                style={[
                  styles.catBarFill,
                  {
                    width: `${(item.total / maxCategoryValue) * 100}%`,
                    backgroundColor: item.color,
                  },
                ]}
              />
            </View>
          </View>
        ))}
        {categoryBreakdown.length === 0 && (
          <Text style={styles.emptyText}>Nenhuma despesa registrada</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  cardsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  cardsRowSingle: {
    paddingHorizontal: 20,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 14,
  },
  categoryList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  categoryItem: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  catIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  catInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  catValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  catBarBg: {
    height: 8,
    backgroundColor: Colors.inputBg,
    borderRadius: 4,
    overflow: 'hidden',
  },
  catBarFill: {
    height: 8,
    borderRadius: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.textLight,
    fontSize: 14,
    paddingVertical: 20,
  },
});
