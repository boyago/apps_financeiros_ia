import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Text as SvgText } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import { colors, spacing, radius } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import { formatCurrency } from '../utils/format';

function StatTile({ icon, label, value, color, bg }) {
  return (
    <Card style={styles.tile}>
      <View style={[styles.tileIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={styles.tileLabel}>{label}</Text>
      <Text style={[styles.tileValue, { color }]} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
    </Card>
  );
}

// Gráfico de barras: entradas x saídas
function BarChart({ income, expense }) {
  const W = 280;
  const H = 160;
  const max = Math.max(income, expense, 1);
  const barW = 70;
  const base = H - 28;
  const scale = (v) => (v / max) * (base - 20);
  const bars = [
    { label: 'Entradas', value: income, color: colors.income, x: 50 },
    { label: 'Saídas', value: expense, color: colors.expense, x: 160 },
  ];
  return (
    <Svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
      <Rect x="0" y={base} width={W} height="1" fill={colors.border} />
      {bars.map((b) => (
        <React.Fragment key={b.label}>
          <Rect x={b.x} y={base - scale(b.value)} width={barW} height={scale(b.value)} rx="8" fill={b.color} />
          <SvgText x={b.x + barW / 2} y={base - scale(b.value) - 6} fontSize="11" fontWeight="700" fill={colors.text} textAnchor="middle">
            {formatCurrency(b.value)}
          </SvgText>
          <SvgText x={b.x + barW / 2} y={base + 16} fontSize="12" fill={colors.textSecondary} textAnchor="middle">
            {b.label}
          </SvgText>
        </React.Fragment>
      ))}
    </Svg>
  );
}

// Gráfico de rosca: proporção entradas x saídas
function DonutChart({ income, expense }) {
  const size = 120;
  const stroke = 18;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = income + expense || 1;
  const incomePct = income / total;
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.expenseLight} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.expense}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * incomePct}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.income}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${c * incomePct} ${c}`}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.donutCenter}>
        <Text style={styles.donutPct}>{Math.round(incomePct * 100)}%</Text>
        <Text style={styles.donutLabel}>entradas</Text>
      </View>
    </View>
  );
}

export default function ReportsScreen() {
  const { totals, transactions } = useApp();

  const byCategory = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((s, t) => s + t.amount, 0) || 1;
    return CATEGORIES.map((c) => {
      const sum = expenses.filter((t) => t.category === c.id).reduce((s, t) => s + t.amount, 0);
      return { ...c, sum, pct: sum / total };
    })
      .filter((c) => c.sum > 0)
      .sort((a, b) => b.sum - a.sum);
  }, [transactions]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Relatórios" subtitle="Resumo financeiro" />

        <View style={styles.tiles}>
          <StatTile icon="wallet-outline" label="Saldo" value={formatCurrency(totals.balance)} color={colors.primary} bg={colors.primaryLight} />
          <StatTile icon="trending-up-outline" label="Receitas" value={formatCurrency(totals.income)} color={colors.income} bg={colors.incomeLight} />
          <StatTile icon="trending-down-outline" label="Despesas" value={formatCurrency(totals.expense)} color={colors.expense} bg={colors.expenseLight} />
        </View>

        <Card style={{ marginTop: spacing.md }}>
          <Text style={styles.cardTitle}>Entradas x Saídas</Text>
          <BarChart income={totals.income} expense={totals.expense} />
        </Card>

        <Card style={[styles.donutCard, { marginTop: spacing.md }]}>
          <DonutChart income={totals.income} expense={totals.expense} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.cardTitle}>Proporção</Text>
            <View style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: colors.income }]} />
              <Text style={styles.legendText}>Entradas</Text>
              <Text style={styles.legendValue}>{formatCurrency(totals.income)}</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: colors.expense }]} />
              <Text style={styles.legendText}>Saídas</Text>
              <Text style={styles.legendValue}>{formatCurrency(totals.expense)}</Text>
            </View>
          </View>
        </Card>

        <Card style={{ marginTop: spacing.md }}>
          <Text style={styles.cardTitle}>Despesas por categoria</Text>
          {byCategory.length === 0 ? (
            <Text style={styles.empty}>Nenhuma despesa registrada.</Text>
          ) : (
            byCategory.map((c) => (
              <View key={c.id} style={styles.catRow}>
                <View style={[styles.catIcon, { backgroundColor: c.color + '22' }]}>
                  <Ionicons name={c.icon} size={18} color={c.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.catHeader}>
                    <Text style={styles.catName}>{c.name}</Text>
                    <Text style={styles.catValue}>{formatCurrency(c.sum)}</Text>
                  </View>
                  <View style={styles.track}>
                    <View style={[styles.fill, { width: `${Math.max(c.pct * 100, 2)}%`, backgroundColor: c.color }]} />
                  </View>
                </View>
              </View>
            ))
          )}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  tiles: { flexDirection: 'row', gap: spacing.sm },
  tile: { flex: 1, padding: spacing.sm + 4 },
  tileIcon: { width: 34, height: 34, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  tileLabel: { fontSize: 12, color: colors.textSecondary },
  tileValue: { fontSize: 14, fontWeight: '800', marginTop: 2 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  donutCard: { flexDirection: 'row', alignItems: 'center' },
  donutCenter: { position: 'absolute', alignItems: 'center' },
  donutPct: { fontSize: 18, fontWeight: '800', color: colors.text },
  donutLabel: { fontSize: 10, color: colors.textSecondary },
  legendRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  legendText: { flex: 1, fontSize: 13, color: colors.textSecondary },
  legendValue: { fontSize: 13, fontWeight: '700', color: colors.text },
  empty: { color: colors.textSecondary, fontSize: 13 },
  catRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm + 4 },
  catIcon: { width: 36, height: 36, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm },
  catHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  catName: { fontSize: 13, fontWeight: '600', color: colors.text },
  catValue: { fontSize: 13, fontWeight: '700', color: colors.text },
  track: { height: 6, backgroundColor: colors.background, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
});
