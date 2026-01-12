import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@cross-platform-app/ui';
import {
  useAppSelector,
  useAppDispatch,
  increment,
  decrement,
} from '@cross-platform-app/shared';

export default function HomeScreen() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>Cross-Platform App 🚀</Text>
      <Text style={styles.subtitle}>React Native (Expo)</Text>

      <View style={styles.counterContainer}>
        <Text style={styles.counterLabel}>Counter:</Text>
        <Text style={styles.counterValue}>{count}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Increment" onPress={() => dispatch(increment())} />
        <View style={styles.spacer} />
        <Button title="Decrement" onPress={() => dispatch(decrement())} />
      </View>

      <Text style={styles.info}>
        This counter is managed by Redux Toolkit from the shared package
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
  },
  counterContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  counterLabel: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  counterValue: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  spacer: {
    width: 16,
  },
  info: {
    marginTop: 40,
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    maxWidth: 300,
  },
});
