import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

export default function SelectChips({ label, options, value, onChange, scroll = true }) {
  const content = options.map((opt) => {
    const active = opt.id === value;
    const tint = opt.color || colors.primary;
    return (
      <TouchableOpacity
        key={opt.id}
        onPress={() => onChange(opt.id)}
        style={[styles.chip, active && { backgroundColor: tint, borderColor: tint }]}
      >
        {opt.icon ? (
          <Ionicons name={opt.icon} size={16} color={active ? colors.white : tint} style={{ marginRight: 6 }} />
        ) : null}
        <Text style={[styles.chipText, active && { color: colors.white }]}>{opt.name}</Text>
      </TouchableOpacity>
    );
  });

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      {scroll ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.row, { flexWrap: 'wrap' }]}>{content}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipText: { fontSize: 13, fontWeight: '600', color: colors.text },
});
