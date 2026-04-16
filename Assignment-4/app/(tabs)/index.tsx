import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../context/auth';

export default function Home() {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Logged in as: {user?.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  welcome: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#666', marginTop: 10 }
});