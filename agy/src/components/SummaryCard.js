import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/colors';

export default function SummaryCard({ title, value, icon, iconColor, bgColor }) {
  return (
    <View style={[styles.container, { backgroundColor: bgColor || Colors.card }]}>
      <View style={[styles.iconWrap, { backgroundColor: (iconColor || Colors.primary) + '18' }]}>
        <Ionicons name={icon} size={24} color={iconColor || Colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color: iconColor || Colors.primary }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: '700',
  },
});
