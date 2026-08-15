import React, { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ReviewScreen() {
  const { image } = useLocalSearchParams<{
    image: string;
  }>();

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRetake = () => {
    router.back();
  };

  const handleAnalyze = async () => {
    if (!image || isAnalyzing) {
      return;
    }

    try {
      setIsAnalyzing(true);

      /*
       * Navigate to the analyzing screen.
       *
       * The actual API request will be performed there.
       */
      router.push({
        pathname: "/scan/analyzing",
        params: {
          image,
        },
      });
    } catch (error) {
      console.error("Unable to start analysis:", error);

      setIsAnalyzing(false);

      Alert.alert(
        "Something went wrong",
        "We couldn't start the plant analysis."
      );
    }
  };

  if (!image) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <View style={styles.errorIcon}>
          <Ionicons
            name="image-outline"
            size={42}
            color="#2E7D32"
          />
        </View>

        <Text style={styles.errorTitle}>
          No image selected
        </Text>

        <Text style={styles.errorDescription}>
          We couldn't find the plant image you selected.
        </Text>

        <Pressable
          style={styles.primaryButton}
          onPress={() =>
            router.replace("/(tabs)/scan")
          }
        >
          <Text style={styles.primaryButtonText}>
            Return to scanner
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      {/* IMAGE */}
      <Image
        source={{ uri: image }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* DARK OVERLAY */}
      <View style={styles.imageOverlay} />

      <View style={styles.overlay}>
        {/* HEADER */}
        <SafeAreaView>
          <View style={styles.header}>
            <Pressable
              style={styles.headerButton}
              onPress={handleRetake}
              disabled={isAnalyzing}
            >
              <Ionicons
                name="close"
                size={24}
                color="#FFFFFF"
              />
            </Pressable>

            <Text style={styles.headerTitle}>
              Review photo
            </Text>

            <View style={styles.headerSpacer} />
          </View>
        </SafeAreaView>

        {/* BOTTOM PANEL */}
        <View style={styles.bottomPanel}>
          <View style={styles.handle} />

          <View style={styles.reviewHeader}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>
                Is this leaf clear?
              </Text>

              <Text style={styles.description}>
                Make sure the leaf is visible and
                reasonably well lit before starting
                the identification.
              </Text>
            </View>

            <View style={styles.checkIcon}>
              <Ionicons
                name="checkmark"
                size={22}
                color="#2E7D32"
              />
            </View>
          </View>

          {/* QUALITY TIPS */}
          <View style={styles.tips}>
            <View style={styles.tip}>
              <Ionicons
                name="sunny-outline"
                size={18}
                color="#2E7D32"
              />

              <Text style={styles.tipText}>
                Good lighting
              </Text>
            </View>

            <View style={styles.tip}>
              <Ionicons
                name="scan-outline"
                size={18}
                color="#2E7D32"
              />

              <Text style={styles.tipText}>
                Leaf visible
              </Text>
            </View>
          </View>

          {/* ACTIONS */}
          <View style={styles.actions}>
            <Pressable
              style={[
                styles.retakeButton,
                isAnalyzing && styles.disabledButton,
              ]}
              onPress={handleRetake}
              disabled={isAnalyzing}
            >
              <Ionicons
                name="camera-reverse-outline"
                size={20}
                color="#2E7D32"
              />

              <Text style={styles.retakeText}>
                Retake
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.analyzeButton,
                isAnalyzing && styles.disabledButton,
              ]}
              onPress={handleAnalyze}
              disabled={isAnalyzing}
            >
              <Ionicons
                name="sparkles"
                size={19}
                color="#FFFFFF"
              />

              <Text style={styles.analyzeText}>
                Analyze plant
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },

  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.12)",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
  },

  header: {
    paddingHorizontal: 18,
    paddingTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "rgba(0, 0, 0, 0.42)",
    alignItems: "center",
    justifyContent: "center",
  },

  headerSpacer: {
    width: 44,
    height: 44,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },

  bottomPanel: {
    backgroundColor: "#F7F9F5",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 25,
  },

  handle: {
    alignSelf: "center",
    width: 42,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#CBD2CA",
    marginBottom: 20,
  },

  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  titleContainer: {
    flex: 1,
    paddingRight: 15,
  },

  title: {
    fontSize: 21,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 6,
  },

  description: {
    fontSize: 13,
    lineHeight: 19,
    color: "#6B746A",
  },

  checkIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
  },

  tips: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },

  tip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    paddingHorizontal: 11,
    paddingVertical: 9,
    gap: 6,
  },

  tipText: {
    fontSize: 11,
    color: "#526052",
    fontWeight: "600",
  },

  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
  },

  retakeButton: {
    flex: 0.8,
    height: 55,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
  },

  retakeText: {
    color: "#2E7D32",
    fontSize: 14,
    fontWeight: "800",
  },

  analyzeButton: {
    flex: 1.2,
    height: 55,
    borderRadius: 17,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  analyzeText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  disabledButton: {
    opacity: 0.55,
  },

  errorContainer: {
    flex: 1,
    backgroundColor: "#F7F9F5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  errorIcon: {
    width: 86,
    height: 86,
    borderRadius: 28,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  errorTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 8,
  },

  errorDescription: {
    color: "#6B746A",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 25,
  },

  primaryButton: {
    height: 52,
    paddingHorizontal: 25,
    borderRadius: 16,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});