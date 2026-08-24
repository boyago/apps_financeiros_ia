import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { EditTransactionScreen } from '../screens/main/EditTransactionScreen';
import { colors } from '../theme';
import { AppStackParamList } from '../types/navigation';
import { MainTabs } from './MainTabs';

type Props = {
  onLogout: () => void;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator({ onLogout }: Props) {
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
      <Stack.Screen name="Principal" options={{ headerShown: false }}>
        {() => <MainTabs onLogout={onLogout} />}
      </Stack.Screen>
      <Stack.Screen
        name="EditarMovimentacao"
        component={EditTransactionScreen}
        options={{ title: 'Movimentação', presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
