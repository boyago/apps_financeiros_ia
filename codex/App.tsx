import { useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FinanceProvider } from './src/context/FinanceContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { colors } from './src/theme';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.expense,
  },
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <SafeAreaProvider>
      <FinanceProvider>
        <NavigationContainer theme={navigationTheme}>
          {isAuthenticated ? (
            <AppNavigator onLogout={() => setIsAuthenticated(false)} />
          ) : (
            <AuthNavigator onAuthenticated={() => setIsAuthenticated(true)} />
          )}
          <StatusBar style="dark" />
        </NavigationContainer>
      </FinanceProvider>
    </SafeAreaProvider>
  );
}
