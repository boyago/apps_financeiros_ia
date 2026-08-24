import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';

export default function EmptyState({ title = 'Nada por aqui', subtitle }) {
  return (
    <View style={styles.box}>
      <Ionicons name="wallet-outline" size={48} color={colors.border} />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', padding: spacing.xl },
  title: { marginTop: spacing.sm, fontSize: 16, fontWeight: '600', color: colors.textSecondary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 4, textAlign: 'center' },
});
