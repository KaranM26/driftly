import React from 'react';
import { Text } from 'react-native';
import { Tabs } from 'expo-router';
import { useStore } from '../../src/store/useStore';
import { moodThemes } from '../../src/theme/colors';
import { palette } from '../../src/theme';

function icon(glyph: string) {
  return ({ color }: { color: string }) => (
    <Text style={{ fontSize: 20, color }}>{glyph}</Text>
  );
}

export default function TabsLayout() {
  const mood = useStore((s) => s.mood);
  const accent = moodThemes[mood].accent;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: accent,
        tabBarInactiveTintColor: palette.inkFaint,
        tabBarStyle: {
          backgroundColor: palette.white,
          borderTopColor: palette.line,
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: icon('◇') }}
      />
      <Tabs.Screen
        name="timeline"
        options={{ title: 'Timeline', tabBarIcon: icon('☰') }}
      />
      <Tabs.Screen
        name="packing"
        options={{ title: 'Packing', tabBarIcon: icon('✓') }}
      />
      <Tabs.Screen
        name="vault"
        options={{ title: 'Vault', tabBarIcon: icon('⛉') }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: 'Explore', tabBarIcon: icon('❀') }}
      />
    </Tabs>
  );
}
