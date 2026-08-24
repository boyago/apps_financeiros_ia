import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../theme/colors';
import { formatCurrency } from '../utils/formatters';

export default function SimpleBarChart({ entradas, saidas }) {
  const max = Math.max(entradas, saidas, 1);
  const maxHeight = 160;

  return (
    <View style={styles.container}>
      <View style={styles.chartArea}>
        <View style={styles.barWrapper}>
          <Text style={styles.barValue}>{formatCurrency(entradas)}</Text>
          <View
            style={[
              styles.bar,
              {
                height: (entradas / max) * maxHeight,
                backgroundColor: Colors.secondary,
              },
            ]}
          />
          <Text style={styles.barLabel}>Entradas</Text>
        </View>
        <View style={styles.barWrapper}>
          <Text style={styles.barValue}>{formatCurrency(saidas)}</Text>
          <View
            style={[
              styles.bar,
              {
                height: (saidas / max) * maxHeight,
                backgroundColor: Colors.danger,
              },
            ]}
          />
          <Text style={styles.barLabel}>Saídas</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  chartArea: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 220,
    paddingTop: 20,
  },
  barWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  bar: {
    width: 60,
    borderRadius: 10,
    minHeight: 10,
  },
  barValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 10,
    fontWeight: '500',
  },
});
