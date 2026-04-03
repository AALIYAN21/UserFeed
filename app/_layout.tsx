// app/_layout.tsx
import { store } from '@/redux/store';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import 'react-native-reanimated';
import { Provider } from 'react-redux';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{headerShown: false}}/>
      <StatusBar style="dark" />
    </Provider>
  );
}
