
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HistoryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Plant Library</Text>

        <Text style={styles.subtitle}>
          Your saved discoveries will live here.
        </Text>

        <View style={styles.emptyState}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="leaf-outline"
              size={32}
              color="#2E7D32"
            />
          </View>

          <Text style={styles.emptyTitle}>
            Your library is empty
          </Text>

          <Text style={styles.emptyText}>
            Scan your first plant and save it to
            start building your personal collection.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },

  content: {
    padding: 24,
    flexGrow: 1,
  },

  title: {
    fontSize: 29,
    fontWeight: "800",
    color: "#172018",
  },

  subtitle: {
    fontSize: 15,
    color: "#6B746A",
    marginTop: 6,
  },

  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    minHeight: 500,
  },

  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#6B746A",
    textAlign: "center",
  },
});

