import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

type Species = {
  scientific_name: string;
  common_names: string[];
  confidence: number;
};

type Benefits = {
  common_name: string;
  uses: string[];
  preparation: string;
  caution: string;
} | null;

type IdentifyResponse = {
  success: boolean;
  best_match?: Species;
  alternatives?: Species[];
  benefits?: Benefits;
  message?: string;
};

export default function ResultScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();

  let result: IdentifyResponse | null = null;
  try {
    result = data ? JSON.parse(data) : null;
  } catch {
    result = null;
  }

  const handleScanAgain = () => router.replace("/(tabs)/scan");
  const handleDone = () => router.replace("/(tabs)");

  if (!result || !result.success || !result.best_match) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Ionicons name="help-circle-outline" size={56} color="#9AA39B" />
          <Text style={styles.emptyTitle}>No match found</Text>
          <Text style={styles.emptyText}>
            {result?.message || "We couldn't identify this plant. Try a clearer, well-lit photo."}
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={handleScanAgain}>
            <Text style={styles.primaryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const { best_match, benefits } = result;
  const confidencePct = Math.round(best_match.confidence * 100);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Identity card */}
        <View style={styles.card}>
          <View style={styles.badgeRow}>
            <View style={styles.confidenceBadge}>
              <Text style={styles.confidenceText}>{confidencePct}% match</Text>
            </View>
          </View>

          <Text style={styles.commonName}>
            {best_match.common_names[0] || best_match.scientific_name}
          </Text>
          <Text style={styles.scientificName}>{best_match.scientific_name}</Text>
        </View>

        {/* Medicinal benefits */}
        {benefits ? (
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Ionicons name="flask-outline" size={20} color="#376B3E" />
              <Text style={styles.sectionTitle}>Medicinal Benefits</Text>
            </View>

            {benefits.uses.map((use, i) => (
              <View key={i} style={styles.useRow}>
                <Ionicons name="checkmark-circle-outline" size={18} color="#2E7D32" />
                <Text style={styles.useText}>{use}</Text>
              </View>
            ))}

            <View style={styles.divider} />

            <Text style={styles.subheading}>Preparation</Text>
            <Text style={styles.bodyText}>{benefits.preparation}</Text>

            <View style={styles.cautionBox}>
              <Ionicons name="alert-circle-outline" size={18} color="#B3261E" />
              <Text style={styles.cautionText}>{benefits.caution}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Ionicons name="information-circle-outline" size={20} color="#7A847B" />
              <Text style={styles.sectionTitle}>No benefits on file yet</Text>
            </View>
            <Text style={styles.bodyText}>
              We identified the species, but don't have medicinal information for it in our
              database yet.
            </Text>
          </View>
        )}

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          This information is for traditional/informational use only and is not a substitute for
          professional medical advice.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleScanAgain}>
          <Text style={styles.secondaryButtonText}>Scan Another</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton} onPress={handleDone}>
          <Text style={styles.primaryButtonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F5F3EA" },
  container: { padding: 18, paddingBottom: 40 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E3E8DF",
  },
  badgeRow: { flexDirection: "row", marginBottom: 10 },
  confidenceBadge: {
    backgroundColor: "#EDF3EA",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  confidenceText: { color: "#376B3E", fontWeight: "700", fontSize: 12 },
  commonName: { fontSize: 24, fontWeight: "800", color: "#203A24" },
  scientificName: { fontSize: 14, fontStyle: "italic", color: "#718074", marginTop: 4 },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 14, gap: 8 },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: "#29442D" },
  useRow: { flexDirection: "row", alignItems: "flex-start", gap: 8, marginBottom: 10 },
  useText: { flex: 1, fontSize: 14, color: "#3A423B", lineHeight: 20 },
  divider: { height: 1, backgroundColor: "#EDF0EA", marginVertical: 14 },
  subheading: { fontSize: 13, fontWeight: "700", color: "#29442D", marginBottom: 6 },
  bodyText: { fontSize: 14, color: "#5C645D", lineHeight: 20 },
  cautionBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#FDECEA",
    borderRadius: 14,
    padding: 12,
    marginTop: 16,
  },
  cautionText: { flex: 1, color: "#B3261E", fontSize: 13, lineHeight: 18 },
  disclaimer: {
    fontSize: 11,
    color: "#9AA39B",
    textAlign: "center",
    lineHeight: 16,
    paddingHorizontal: 10,
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    padding: 18,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    backgroundColor: "#EDF3EA",
  },
  secondaryButtonText: { color: "#376B3E", fontWeight: "700", fontSize: 15 },
  primaryButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    backgroundColor: "#2E7D32",
  },
  primaryButtonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", padding: 30 },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: "#1D3421", marginTop: 16, marginBottom: 8 },
  emptyText: { fontSize: 14, color: "#7A827A", textAlign: "center", lineHeight: 20, marginBottom: 24 },
});
