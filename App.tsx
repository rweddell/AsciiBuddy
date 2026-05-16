import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useBuddyStore } from './src/state/buddyStore';
import { useTickEngine } from './src/state/tick';
import { MainScreen } from './src/screens/MainScreen';
import { NameScreen } from './src/screens/NameScreen';
import { colors } from './src/theme';

export default function App() {
  const name = useBuddyStore((s) => s.name);
  useTickEngine();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <StatusBar style="light" />
        {name === null ? <NameScreen /> : <MainScreen />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
});
