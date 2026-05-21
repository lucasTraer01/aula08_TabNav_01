import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import Home from './src/Telas/Home';
import Portfolio from './src/Telas/Portfolio';
import Contato from './src/Telas/Contato';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#8b1111" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#c62828',
          tabBarInactiveTintColor: '#bf8d8d',
          tabBarLabelPosition: 'below-icon',
          tabBarStyle: {
            height: 72,
            paddingTop: 8,
            paddingBottom: 10,
            backgroundColor: '#fff5f5',
            borderTopColor: '#f0c7c7',
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
          tabBarIcon: ({ focused }) => {
            const icons = {
              Home: {
                symbol: '⌂',
                color: focused ? '#c62828' : '#bf8d8d',
                size: focused ? 26 : 22,
              },
              Portfolio: {
                symbol: '◉',
                color: focused ? '#d32f2f' : '#bf8d8d',
                size: focused ? 28 : 22,
              },
              Contato: {
                symbol: '✉',
                color: focused ? '#b71c1c' : '#bf8d8d',
                size: focused ? 25 : 21,
              },
            };
            const icon = icons[route.name];

            return (
              <Text
                style={{
                  color: icon.color,
                  fontSize: icon.size,
                  fontWeight: '700',
                  lineHeight: icon.size + 2,
                }}
              >
                {icon.symbol}
              </Text>
            );
          },
        })}
      >
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Portfolio" component={Portfolio} />
        <Tab.Screen name="Contato" component={Contato} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
