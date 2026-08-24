import { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AddTransactionScreen } from '../screens/main/AddTransactionScreen';
import { DashboardScreen } from '../screens/main/DashboardScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { ReportsScreen } from '../screens/main/ReportsScreen';
import { TransactionsScreen } from '../screens/main/TransactionsScreen';
import { colors, radius, shadow } from '../theme';
import { MainTabParamList } from '../types/navigation';

type Props = {
  onLogout: () => void;
};

type IconName = ComponentProps<typeof Ionicons>['name'];

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcons: Record<keyof MainTabParamList, { active: IconName; inactive: IconName }> = {
  Inicio: { active: 'home', inactive: 'home-outline' },
  Movimentacoes: { active: 'swap-horizontal', inactive: 'swap-horizontal-outline' },
  Adicionar: { active: 'add', inactive: 'add' },
  Relatorios: { active: 'bar-chart', inactive: 'bar-chart-outline' },
  Perfil: { active: 'person', inactive: 'person-outline' },
};

export function MainTabs({ onLogout }: Props) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused, color, size }) => {
          const icon = tabIcons[route.name];
          if (route.name === 'Adicionar') {
            return (
              <View style={styles.addButton}>
                <Ionicons name="add" size={29} color={colors.primary} />
              </View>
            );
          }
          return <Ionicons name={focused ? icon.active : icon.inactive} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={DashboardScreen} options={{ title: 'Início' }} />
      <Tab.Screen
        name="Movimentacoes"
        component={TransactionsScreen}
        options={{ title: 'Movimentações' }}
      />
      <Tab.Screen
        name="Adicionar"
        component={AddTransactionScreen}
        options={{ title: 'Adicionar', tabBarItemStyle: styles.addTabItem }}
      />
      <Tab.Screen name="Relatorios" component={ReportsScreen} options={{ title: 'Relatórios' }} />
      <Tab.Screen name="Perfil" options={{ title: 'Perfil' }}>
        {() => <ProfileScreen onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    height: 82,
    paddingTop: 9,
    paddingBottom: 10,
    paddingHorizontal: 5,
    borderTopWidth: 0,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.surface,
    ...shadow,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  addTabItem: {
    paddingTop: 0,
  },
  addButton: {
    width: 54,
    height: 54,
    marginTop: -29,
    borderRadius: radius.pill,
    borderWidth: 5,
    borderColor: colors.background,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 7,
  },
});
