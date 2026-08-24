import { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../components/AppButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors, radius, shadow, spacing } from '../../theme';

type Props = {
  onLogout: () => void;
};

export function ProfileScreen({ onLogout }: Props) {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ScreenHeader title="Perfil" subtitle="Sua conta e preferências do aplicativo." />

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AS</Text>
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.name}>Alexandre Silva</Text>
            <Text style={styles.email}>demo@meubolso.com</Text>
          </View>
          <Pressable accessibilityLabel="Editar perfil" style={styles.editButton}>
            <Ionicons name="pencil-outline" size={18} color={colors.primary} />
          </Pressable>
        </View>

        <View style={styles.menuCard}>
          <MenuItem
            icon="person-outline"
            title="Dados pessoais"
            subtitle="Nome, e-mail e senha"
          />
          <View style={styles.divider} />
          <MenuItem
            icon="notifications-outline"
            title="Notificações"
            subtitle="Lembretes e alertas financeiros"
          />
          <View style={styles.divider} />
          <MenuItem
            icon="shield-checkmark-outline"
            title="Privacidade"
            subtitle="Segurança e proteção de dados"
          />
          <View style={styles.divider} />
          <MenuItem icon="help-circle-outline" title="Ajuda" subtitle="Dúvidas sobre o aplicativo" />
        </View>

        <View style={styles.demoCard}>
          <View style={styles.demoIcon}>
            <Ionicons name="flask-outline" size={22} color={colors.primary} />
          </View>
          <View style={styles.demoCopy}>
            <Text style={styles.demoTitle}>Modo demonstração</Text>
            <Text style={styles.demoText}>
              Os dados ficam somente na memória e são restaurados ao reiniciar o app.
            </Text>
          </View>
        </View>

        <AppButton title="Sair da conta" icon="log-out-outline" variant="ghost" onPress={onLogout} />
        <Text style={styles.version}>Meu Bolso · versão 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

type MenuItemProps = {
  icon: ComponentProps<typeof Ionicons>['name'];
  title: string;
  subtitle: string;
};

function MenuItem({ icon, title, subtitle }: MenuItemProps) {
  return (
    <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}>
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.menuCopy}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward-outline" size={18} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 120,
    gap: spacing.xxl,
  },
  profileCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    padding: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadow,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900',
  },
  profileCopy: {
    flex: 1,
    gap: 5,
  },
  name: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  email: {
    color: '#C8D5E0',
    fontSize: 12,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    ...shadow,
  },
  menuItem: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  pressed: {
    opacity: 0.65,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuCopy: {
    flex: 1,
    gap: 4,
  },
  menuTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  menuSubtitle: {
    color: colors.muted,
    fontSize: 11,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.sm,
  },
  demoCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: '#CFE9DE',
    backgroundColor: colors.accentSoft,
    padding: spacing.lg,
    flexDirection: 'row',
    gap: spacing.md,
  },
  demoIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoCopy: {
    flex: 1,
    gap: 4,
  },
  demoTitle: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  demoText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  version: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'center',
  },
});
