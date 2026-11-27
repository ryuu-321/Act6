import React, { useContext } from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider, AppContext } from './AppContext';
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

// Lives inside the Provider, so it can read the shared cart count for the badge
function Tabs() {
  const { totalItems } = useContext(AppContext);

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Shop"
        component={ShopTab}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛍️</Text> }}
      />
      <Tab.Screen
        name="Cart"
        component={CartTab}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛒</Text>,
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    // The Provider wraps the NavigationContainer, so every screen can use the context
    <AppProvider>
      <NavigationContainer>
        <Tabs />
      </NavigationContainer>
    </AppProvider>
  );
}