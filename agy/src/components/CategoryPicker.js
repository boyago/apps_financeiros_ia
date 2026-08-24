import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/colors';
import { CATEGORIES } from '../data/mockData';

export default function CategoryPicker({ selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {CATEGORIES.map((cat) => {
        const isSelected = selected === cat.name;
        return (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.item,
              isSelected && { backgroundColor: cat.color + '20', borderColor: cat.color },
            ]}
            onPress={() => onSelect(cat.name)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrap, { backgroundColor: cat.color + '18' }]}>
              <Ionicons name={cat.icon} size={20} color={cat.color} />
            </View>
            <Text style={[styles.label, isSelected && { color: cat.color, fontWeight: '600' }]}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 10,
    paddingVertical: 4,
  },
  item: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    minWidth: 80,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
