import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

// Change this to your backend's address.
// - iOS Simulator: http://localhost:8000
// - Physical phone (Expo Go): http://YOUR_COMPUTER_LAN_IP:8000
//   e.g. "http://192.168.1.42:8000"
const API_BASE_URL = "http://localhost:8000";

export default function ReviewScreen() {
  const { image } = useLocalSearchParams<{ image: string }>();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!image) return;

    setError(null);
    setUploading(true);

    // Move to the analyzing/loading screen right away — the
    // upload continues in the background and result.tsx receives
    // the data once it resolves.
    router.push("/scan/analyzing");

    try {
      const formData = new FormData();
      formData.append("image", {
        uri: image,
        name: "leaf.jpg",
        type: "image/jpeg",
      } as any);

      const response = await fetch(`${API_BASE_URL}/identify`, {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        throw new Error(errBody?.detail || `Server error (${response.status})`);
      }

      const data = await response.json();

      // Replace the analyzing screen with the result screen so
      // the user can't navigate "back" into the loading state.
      router.replace({
        pathname: "/scan/result",
        params: { data: JSON.stringify(data) },
      });
    } catch (err: any) {
      // Send the user back to review with an error message
      // instead of leaving them stuck on the analyzing screen.
      router.replace({
        pathname: "/scan/review",
        params: {
          image,
          error: err?.message || "Could not reach the server. Check your connection.",
        },
      });
    } finally {
      setUploading(false);
    }
  };

  const params = useLocalSearchParams<{ error?: string }>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1D3421" />
        </TouchableOpacity>
        <Text style={styles.title}>Review Photo</Text>
        <View style={{ width: 24 }} />
      </View>

      {image ? (
        <Image source={{ uri: image }} style={styles.preview} resizeMode="cover" />
      ) : (
        <View style={[styles.preview, styles.previewPlaceholder]}>
          <Ionicons name="image-outline" size={48} color="#9AA39B" />
          <Text style={styles.placeholderText}>No photo found</Text>
        </View>
      )}

      {(error || params.error) && (
        <View style={styles.errorBanner}>
          <Ionicons name="alert-circle-outline" size={18} color="#B3261E" />
          <Text style={styles.errorText}>{error || params.error}</Text>
        </View>
      )}

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.retakeButton}
          onPress={() => router.back()}
          disabled={uploading}
        >
          <Text style={styles.retakeText}>Retake</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.confirmButton, uploading && styles.confirmButtonDisabled]}
          onPress={handleConfirm}
          disabled={uploading || !image}
        >
          <Text style={styles.confirmText}>
            {uploading ? "Uploading..." : "Identify Plant"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F5F3EA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  backButton: { padding: 4 },
  title: { fontSize: 18, fontWeight: "800", color: "#1D3421" },
  preview: {
    flex: 1,
    marginHorizontal: 18,
    borderRadius: 22,
    backgroundColor: "#E2E6DD",
  },
  previewPlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: { marginTop: 8, color: "#9AA39B" },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FDECEA",
    marginHorizontal: 18,
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
  },
  errorText: { color: "#B3261E", marginLeft: 8, flex: 1, fontSize: 13 },
  footer: {
    flexDirection: "row",
    gap: 12,
    padding: 18,
  },
  retakeButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    backgroundColor: "#EDF3EA",
  },
  retakeText: { color: "#376B3E", fontWeight: "700", fontSize: 15 },
  confirmButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    backgroundColor: "#2E7D32",
  },
  confirmButtonDisabled: { backgroundColor: "#9AA39B" },
  confirmText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
});
