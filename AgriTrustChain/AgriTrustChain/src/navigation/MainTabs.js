// src/navigation/MainTabs.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '../theme/colors';
import { shadows } from '../theme/spacing';

import HomeScreen    from '../screens/common/HomeScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import SettingsScreen from '../screens/common/SettingsScreen';

const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Home',     component: HomeScreen,    emoji: '🏠' },
  { name: 'Profile',  component: ProfileScreen,  emoji: '👤' },
  { name: 'Settings', component: SettingsScreen, emoji: '⚙️' },
];

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor:   colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.label,
      tabBarIcon: ({ focused }) => {
  const tab = TABS.find(t => t.name === route.name);
  return (
    <View style={[styles.iconWrap, focused && styles.iconActive]}>
      <Text style={{ fontSize: 20 }}>{tab?.emoji}</Text>
    </View>
  );
},
      })}
    >
      {TABS.map(tab => (
        <Tab.Screen key={tab.name} name={tab.name} component={tab.component} />
      ))}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 0,
    height: 68,
    paddingBottom: 8,
    paddingTop: 4,
    ...shadows.lg,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
    marginBottom: 2,
  },
  iconWrap: {
    width: 44, height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: colors.primarySurface,
  },
});
