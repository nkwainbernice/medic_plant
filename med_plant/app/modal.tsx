import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Plant Details</Text>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#2E7D32" />
        </Pressable>
      </View>

      <Text style={styles.description}>
        View detailed information about identified plants, including their properties and uses.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Features</Text>
        <Text style={styles.cardText}>• Scientific classification</Text>
        <Text style={styles.cardText}>• Medicinal properties</Text>
        <Text style={styles.cardText}>• Traditional uses</Text>
        <Text style={styles.cardText}>• Growth information</Text>
      </View>

      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B4D23',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666666',
    marginBottom: 20,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F0F7F1',
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B4D23',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555555',
    marginBottom: 6,
  },
});
