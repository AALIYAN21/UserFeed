// app/index.tsx
import { auth } from '@/config/firebaseConfig';
import { useRootNavigationState, useRouter } from 'expo-router';
import { onAuthStateChanged, User } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function Index() {
  const router = useRouter();
  const navigationState = useRootNavigationState();
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      setUser(firebaseUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // hold until navigation is ready & auth state is resolved
    if (!navigationState?.key || user === undefined) return;

    if (user) {
      router.replace('/(protected)');
    } else {
      router.replace('/(auth)/login');
    }
  }, [navigationState?.key, user]);

  // loader until redirect happens 
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#FF385C" />
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
});