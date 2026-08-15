import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  router,
  useLocalSearchParams,
} from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const API_URL = "http://192.168.1.100:8000";

const steps = [
  "Preparing image",
  "Sending image for identification",
  "Examining plant features",
  "Preparing plant information",
];

export default function AnalyzingScreen() {
  const { image } = useLocalSearchParams<{
    image: string;
  }>();

  const [currentStep, setCurrentStep] =
    useState(0);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const analyze = async () => {
      if (!image) {
        if (mounted) {
          setError(
            "No plant image was provided."
          );
        }

        return;
      }

      try {
        setError(null);

        /*
         * Step 1
         */
        setCurrentStep(0);

        /*
         * Build multipart form data.
         *
         * IMPORTANT:
         * Your FastAPI endpoint expects the
         * field name "image".
         */
        const formData = new FormData();

        formData.append("image", {
          uri: image,
          name: "plant.jpg",
          type: "image/jpeg",
        } as any);

        /*
         * Step 2
         */
        if (mounted) {
          setCurrentStep(1);
        }

        /*
         * Send image to FastAPI.
         */
        const response = await fetch(
          `${API_URL}/identify`,
          {
            method: "POST",
            body: formData,
            headers: {
              Accept: "application/json",
            },
          }
        );

        /*
         * Read response body.
         *
         * We read text first because it gives us
         * a useful error when FastAPI doesn't return
         * valid JSON.
         */
        const responseText =
          await response.text();

        let data: any;

        try {
          data = JSON.parse(responseText);
        } catch {
          throw new Error(
            "The server returned an invalid response."
          );
        }

        /*
         * HTTP error from FastAPI.
         */
        if (!response.ok) {
          throw new Error(
            data?.detail ||
              data?.message ||
              "Plant identification failed."
          );
        }

        /*
         * Backend-level error.
         */
        if (data?.success === false) {
          throw new Error(
            data?.message ||
              "The plant could not be identified."
          );
        }

        /*
         * Step 3
         */
        if (mounted) {
          setCurrentStep(2);
        }

        /*
         * Small delay so the user can actually see
         * the analysis stage instead of having the
         * screen flash by instantly.
         */
        await new Promise((resolve) =>
          setTimeout(resolve, 500)
        );

        /*
         * Step 4
         */
        if (mounted) {
          setCurrentStep(3);
        }

        await new Promise((resolve) =>
          setTimeout(resolve, 500)
        );

        /*
         * Send the actual backend result to
         * the result screen.
         *
         * JSON.stringify is used because Expo Router
         * params are strings.
         */
        if (mounted) {
          router.replace({
            pathname: "/scan/result",
            params: {
              image,
              result: JSON.stringify(data),
            },
          });
        }
      } catch (err) {
        console.error(
          "Plant analysis error:",
          err
        );

        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to analyze the plant."
          );
        }
      }
    };

    analyze();

    return () => {
      mounted = false;
    };
  }, [image]);

  /*
   * ERROR STATE
   */
  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <View style={styles.errorIcon}>
          <Text style={styles.errorIconText}>
            !
          </Text>
        </View>

        <Text style={styles.errorTitle}>
          Analysis failed
        </Text>

        <Text style={styles.errorDescription}>
          {error}
        </Text>

        <Text style={styles.errorHint}>
          Check that your phone and computer are on
          the same network and that the FastAPI server
          is running.
        </Text>

        <View style={styles.errorActions}>
          <Pressable
            style={styles.retryButton}
            onPress={() => router.back()}
          >
            <Text style={styles.retryText}>
              Try again
            </Text>
          </Pressable>

          <Pressable
            style={styles.scannerButton}
            onPress={() =>
              router.replace("/(tabs)/scan")
            }
          >
            <Text style={styles.scannerText}>
              Back to scanner
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* IMAGE PREVIEW */}
        {image ? (
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: image }}
              style={styles.image}
              resizeMode="cover"
            />

            <View style={styles.imageOverlay} />

            <View style={styles.scanLine} />
          </View>
        ) : null}

        {/* LOADER */}
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color="#2E7D32"
          />
        </View>

        <Text style={styles.title}>
          Identifying your plant
        </Text>

        <Text style={styles.description}>
          MedLeaf is examining the leaf and comparing
          its characteristics with the plant database.
        </Text>

        {/* STEPS */}
        <View style={styles.steps}>
          {steps.map((item, index) => {
            const completed =
              index < currentStep;

            const active =
              index === currentStep;

            return (
              <View
                key={item}
                style={styles.stepRow}
              >
                <View
                  style={[
                    styles.stepIcon,
                    completed &&
                      styles.completedIcon,
                    active &&
                      styles.activeIcon,
                  ]}
                >
                  {completed ? (
                    <Text style={styles.check}>
                      ✓
                    </Text>
                  ) : (
                    <View
                      style={[
                        styles.stepDot,
                        active &&
                          styles.activeDot,
                      ]}
                    />
                  )}
                </View>

                <Text
                  style={[
                    styles.stepText,
                    active &&
                      styles.activeStepText,
                    completed &&
                      styles.completedText,
                  ]}
                >
                  {item}
                </Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.waitText}>
          This may take a few seconds...
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },

  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 35,
  },

  imageWrapper: {
    width: 210,
    height: 210,
    borderRadius: 28,
    overflow: "hidden",
    marginBottom: 30,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(20, 60, 25, 0.18)",
  },

  scanLine: {
    position: "absolute",
    left: 15,
    right: 15,
    top: "50%",
    height: 2,
    backgroundColor: "#6BCB70",
  },

  loader: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#172018",
    textAlign: "center",
    marginBottom: 9,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: "#6B746A",
    textAlign: "center",
    maxWidth: 335,
    marginBottom: 32,
  },

  steps: {
    width: "100%",
    maxWidth: 340,
  },

  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  stepIcon: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: "#E2E7E1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  completedIcon: {
    backgroundColor: "#2E7D32",
  },

  activeIcon: {
    backgroundColor: "#E8F5E9",
  },

  check: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  stepDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#AAB3AA",
  },

  activeDot: {
    backgroundColor: "#2E7D32",
  },

  stepText: {
    fontSize: 13,
    color: "#8A9389",
    fontWeight: "600",
  },

  activeStepText: {
    color: "#2E7D32",
    fontWeight: "800",
  },

  completedText: {
    color: "#526052",
  },

  waitText: {
    marginTop: 22,
    color: "#929A91",
    fontSize: 12,
  },

  /*
   * ERROR
   */

  errorContainer: {
    flex: 1,
    backgroundColor: "#F7F9F5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  errorIcon: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: "#FDECEC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  errorIconText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#C62828",
  },

  errorTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 9,
  },

  errorDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: "#626B62",
    textAlign: "center",
    maxWidth: 340,
  },

  errorHint: {
    fontSize: 12,
    lineHeight: 18,
    color: "#8A9389",
    textAlign: "center",
    marginTop: 12,
    maxWidth: 330,
  },

  errorActions: {
    width: "100%",
    marginTop: 28,
    gap: 10,
  },

  retryButton: {
    height: 53,
    borderRadius: 16,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
  },

  retryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  scannerButton: {
    height: 53,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
  },

  scannerText: {
    color: "#2E7D32",
    fontSize: 15,
    fontWeight: "800",
  },
});