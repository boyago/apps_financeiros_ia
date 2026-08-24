import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { colors, spacing, radius } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import { AvatarIllustration } from '../components/Illustrations';
import { formatCurrency } from '../utils/format';

function MenuItem({ icon, label, onPress }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { user, logout, transactions, totals } = useApp();
  const soon = () => Alert.alert('Em breve', 'Funcionalidade disponível em uma próxima versão.');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <ScreenHeader title="Perfil" />

        <Card style={styles.profileCard}>
          <AvatarIllustration size={72} />
          <View style={{ marginLeft: spacing.md, flex: 1 }}>
            <Text style={styles.name}>{user?.name}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </Card>

        <View style={styles.stats}>
          <Card style={styles.stat}>
            <Text style={styles.statValue}>{transactions.length}</Text>
            <Text style={styles.statLabel}>Movimentações</Text>
          </Card>
          <Card style={styles.stat}>
            <Text style={[styles.statValue, { color: totals.balance >= 0 ? colors.income : colors.expense }]} numberOfLines={1} adjustsFontSizeToFit>
              {formatCurrency(totals.balance)}
            </Text>
            <Text style={styles.statLabel}>Saldo</Text>
          </Card>
        </View>

        <Card style={{ marginTop: spacing.md, paddingVertical: spacing.xs }}>
          <MenuItem icon="person-outline" label="Editar dados pessoais" onPress={soon} />
          <MenuItem icon="notifications-outline" label="Notificações" onPress={soon} />
          <MenuItem icon="shield-checkmark-outline" label="Segurança" onPress={soon} />
          <MenuItem icon="help-circle-outline" label="Ajuda e suporte" onPress={soon} />
        </Card>

        <PrimaryButton title="Sair" variant="danger" onPress={logout} style={{ marginTop: spacing.lg }} />
        <Text style={styles.version}>Financeiro v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  profileCard: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 18, fontWeight: '800', color: colors.text, textTransform: 'capitalize' },
  email: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  stats: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  menuIcon: { width: 36, height: 36, borderRadius: radius.sm, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
  version: { textAlign: 'center', color: colors.textSecondary, fontSize: 12, marginTop: spacing.md },
});
