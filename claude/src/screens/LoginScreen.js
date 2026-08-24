import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../theme';
import Input from '../components/Input';
import PrimaryButton from '../components/PrimaryButton';
import { FinanceIllustration } from '../components/Illustrations';

export default function LoginScreen() {
  const { login } = useApp();
  const [email, setEmail] = useState('demo@financeiro.app');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email.includes('@')) {
      Alert.alert('Atenção', 'Informe um e-mail válido.');
      return false;
    }
    if (password.length < 4) {
      Alert.alert('Atenção', 'A senha deve ter ao menos 4 caracteres.');
      return false;
    }
    return true;
  };

  const handleLogin = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login(email);
    }, 600);
  };

  const handleSignUp = () => {
    if (!validate()) return;
    Alert.alert('Conta criada', 'Sua conta foi criada com sucesso (simulação).', [
      { text: 'Entrar', onPress: () => login(email) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.hero}>
            <FinanceIllustration />
            <Text style={styles.title}>Financeiro</Text>
            <Text style={styles.subtitle}>Controle suas finanças de forma simples</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="E-mail"
              icon="mail-outline"
              placeholder="seu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <Input
              label="Senha"
              icon="lock-closed-outline"
              placeholder="••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <PrimaryButton title="Entrar" onPress={handleLogin} loading={loading} />
            <PrimaryButton
              title="Criar Conta"
              variant="outline"
              onPress={handleSignUp}
              style={{ marginTop: spacing.sm }}
            />
            <Text style={styles.hint}>Use qualquer e-mail e senha para testar.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  container: { flexGrow: 1, padding: spacing.lg, justifyContent: 'center' },
  hero: { alignItems: 'center', marginBottom: spacing.xl },
  title: { fontSize: 30, fontWeight: '800', color: colors.text, marginTop: spacing.md },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  form: { width: '100%', maxWidth: 420, alignSelf: 'center' },
  hint: { textAlign: 'center', color: colors.textSecondary, fontSize: 12, marginTop: spacing.md },
});
