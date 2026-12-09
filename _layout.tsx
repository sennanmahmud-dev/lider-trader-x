import { Tabs } from 'expo-router';
import {
  BookOpen,
  Bot,
  Brain,
  CandlestickChart as ChartIcon,
  ClipboardList,
  Compass,
  Home,
  User,
} from 'lucide-react-native';
import React from 'react';
import { COLORS } from '../../src/theme/tokens';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.bgSecondary,
          borderTopColor: COLORS.borderSubtle,
          height: 64,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarActiveTintColor: COLORS.electricCyan,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'الرئيسية',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: 'السوق',
          tabBarIcon: ({ color, size }) => <ChartIcon color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="academy"
        options={{
          title: 'الأكاديمية',
          tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="strategies"
        options={{
          title: 'الاستراتيجيات',
          tabBarIcon: ({ color, size }) => <Compass color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="mindset"
        options={{
          title: 'السيكولوجية',
          tabBarIcon: ({ color, size }) => <Brain color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: 'LIDER AI',
          tabBarIcon: ({ color, size }) => <Bot color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'السجل',
          tabBarIcon: ({ color, size }) => <ClipboardList color={color} size={size - 2} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'الحساب',
          tabBarIcon: ({ color, size }) => <User color={color} size={size - 2} />,
        }}
      />
    </Tabs>
  );
}
