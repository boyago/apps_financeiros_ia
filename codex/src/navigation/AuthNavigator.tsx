import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CreateAccountScreen } from '../screens/auth/CreateAccountScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { colors } from '../theme';
import { AuthStackParamList } from '../types/navigation';

type Props = {
  onAuthenticated: () => void;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator({ onAuthenticated }: Props) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.primary,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Login" options={{ headerShown: false }}>
        {(props) => <LoginScreen {...props} onAuthenticated={onAuthenticated} />}
      </Stack.Screen>
      <Stack.Screen name="CriarConta" options={{ title: 'Criar conta' }}>
        {(props) => <CreateAccountScreen {...props} onAuthenticated={onAuthenticated} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
