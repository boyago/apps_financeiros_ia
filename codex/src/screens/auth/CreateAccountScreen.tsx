import { useState } from 'react';
import {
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
import { colors, spacing } from '../../theme';
import { AuthStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'CriarConta'> & {
  onAuthenticated: () => void;
};

export function CreateAccountScreen({ onAuthenticated }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleCreateAccount() {
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()) || password.length < 4) {
      setError('Preencha nome, e-mail válido e uma senha com ao menos 4 caracteres.');
      return;
    }
    onAuthenticated();
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.copy}>
              <Text style={styles.title}>Crie sua conta</Text>
              <Text style={styles.subtitle}>
                Comece com os dados simulados e personalize suas movimentações.
              </Text>
            </View>
            <View style={styles.form}>
              <FormField
                label="Nome"
                icon="person-outline"
                placeholder="Como podemos chamar você?"
                value={name}
                onChangeText={(value) => {
                  setName(value);
                  setError('');
                }}
                autoCapitalize="words"
              />
              <FormField
                label="E-mail"
                icon="mail-outline"
                placeholder="voce@email.com"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  setError('');
                }}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <FormField
                label="Senha"
                icon="lock-closed-outline"
                placeholder="Mínimo de 4 caracteres"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setError('');
                }}
                secureTextEntry
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <AppButton
                title="Criar conta e entrar"
                icon="checkmark-outline"
                onPress={handleCreateAccount}
              />
            </View>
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
    padding: spacing.xl,
  },
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    gap: spacing.xxxl,
    paddingTop: spacing.xl,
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
    gap: spacing.xl,
  },
  error: {
    color: colors.expense,
    fontSize: 13,
    lineHeight: 19,
  },
});
