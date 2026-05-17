import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useStore } from '../src/store/useStore';
import { palette } from '../src/theme';

export default function RootLayout() {
  const hydrated = useStore((s) => s.hydrated);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        {!hydrated ? (
          <View
            style={{
              flex: 1,
              backgroundColor: palette.cloud,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ActivityIndicator color={palette.dustyBlueDeep} />
          </View>
        ) : (
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: palette.cloud },
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="import" options={{ presentation: 'modal' }} />
            <Stack.Screen
              name="trip-form"
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen name="paywall" options={{ presentation: 'modal' }} />
            <Stack.Screen name="journal" options={{ presentation: 'modal' }} />
            <Stack.Screen
              name="settings"
              options={{ presentation: 'modal' }}
            />
          </Stack>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
