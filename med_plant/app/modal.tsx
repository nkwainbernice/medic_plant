import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Project info</Text>
      <Text style={styles.description}>
        This app was prepared as a fresh starting point for your next mobile project.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What you can do next</Text>
        <Text style={styles.cardText}>Replace the sample content, connect APIs, and build your own experience.</Text>
      </View>

      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b7280',
    marginBottom: 20,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#f3f7f2',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4b5563',
  },
});
