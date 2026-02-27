import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons'; // Додаємо для ширшого вибору
import { Link, Tabs } from 'expo-router';
import { Pressable } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: useClientOnlyValue(false, true),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Orders', // Краща назва для користувача
          tabBarIcon: ({ color }) => (
            // "list-alt" або "history" добре підходять для списку замовлень
            <FontAwesome name="list-alt" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Import & Create', // Оскільки тут і CSV, і ручне створення
          tabBarIcon: ({ color }) => (
            // "plus-square" для створення або "database" для імпорту
            <FontAwesome name="plus-square" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
