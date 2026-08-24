import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../components/AppButton';
import { FormField } from '../../components/FormField';
import { colors, radius, shadow, spacing } from '../../theme';
import { AuthStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'> & {
  onAuthenticated: () => void;
};

export function LoginScreen({ navigation, onAuthenticated }: Props) {
  const [email, setEmail] = useState('demo@meubolso.com');
  const [password, setPassword] = useState('123456');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  function handleLogin() {
    const nextErrors: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = 'Digite um e-mail válido.';
    if (password.length < 4) nextErrors.password = 'A senha deve ter ao menos 4 caracteres.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onAuthenticated();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.brandRow}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>M</Text>
              </View>
              <Text style={styles.brand}>Meu Bolso</Text>
            </View>

            <View style={styles.illustrationCard}>
              <View style={styles.illustrationCopy}>
                <Text style={styles.illustrationEyebrow}>SUAS FINANÇAS</Text>
                <Text style={styles.illustrationTitle}>Organize hoje. Respire melhor amanhã.</Text>
              </View>
              <Image
                source={require('../../../assets/images/finance-illustration.png')}
                resizeMode="contain"
                style={styles.illustration}
              />
            </View>

            <View style={styles.copy}>
              <Text style={styles.title}>Bem-vindo de volta</Text>
              <Text style={styles.subtitle}>Entre para acompanhar seu dinheiro sem complicação.</Text>
            </View>

            <View style={styles.form}>
              <FormField
                label="E-mail"
                icon="mail-outline"
                placeholder="voce@email.com"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  setErrors((current) => ({ ...current, email: undefined }));
                }}
                error={errors.email}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
              />
              <FormField
                label="Senha"
                icon="lock-closed-outline"
                placeholder="Sua senha"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setErrors((current) => ({ ...current, password: undefined }));
                }}
                error={errors.password}
                secureTextEntry
                textContentType="password"
                onSubmitEditing={handleLogin}
              />
              <AppButton title="Entrar" icon="arrow-forward-outline" onPress={handleLogin} />
              <AppButton
                title="Criar conta"
                variant="ghost"
                onPress={() => navigation.navigate('CriarConta')}
              />
            </View>

            <Text style={styles.demoHint}>Dados de demonstração já preenchidos para facilitar o teste.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboard: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    gap: spacing.xxl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: colors.accent,
    fontWeight: '900',
    fontSize: 18,
  },
  brand: {
    color: colors.primary,
    fontSize: 19,
    fontWeight: '800',
  },
  illustrationCard: {
    minHeight: 188,
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    overflow: 'hidden',
    padding: spacing.xl,
    justifyContent: 'center',
    ...shadow,
  },
  illustrationCopy: {
    width: '54%',
    zIndex: 1,
    gap: spacing.sm,
  },
  illustrationEyebrow: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  illustrationTitle: {
    color: colors.white,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '800',
  },
  illustration: {
    position: 'absolute',
    width: 205,
    height: 205,
    right: -27,
    bottom: -20,
  },
  copy: {
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 29,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  form: {
    gap: spacing.lg,
  },
  demoHint: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    paddingBottom: spacing.md,
  },
});
