import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  router,
  useLocalSearchParams,
} from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

type BestMatch = {
  scientific_name?: string;
  common_names?: string[];
  score?: number;
  confidence?: number;
};

type Benefits = {
  medicinal_properties?: string[];
  potential_uses?: string[];
  diseases?: string[];
  conditions?: string[];
  uses?: string[];
  safety_notes?: string[];
  warnings?: string[];
  description?: string;
};

type Alternative = {
  scientific_name?: string;
  common_names?: string[];
  score?: number;
};

type AnalysisResult = {
  success?: boolean;
  best_match?: BestMatch | null;
  alternatives?: Alternative[];
  benefits?: Benefits | null;
  message?: string | null;
};

export default function ResultScreen() {
  const params = useLocalSearchParams<{
    image?: string;
    result?: string;
  }>();

  const image = params.image;

  let result: AnalysisResult = {};

  try {
    if (params.result) {
      result = JSON.parse(params.result);
    }
  } catch (error) {
    console.error(
      "Unable to parse analysis result:",
      error
    );
  }

  const bestMatch = result.best_match;

  const benefits = result.benefits;

  const scientificName =
    bestMatch?.scientific_name ||
    "Unknown plant";

  const commonName =
    bestMatch?.common_names?.[0] ||
    "Plant not identified";

  const confidence =
    bestMatch?.confidence ??
    bestMatch?.score ??
    0;

  /*
   * Pl@ntNet scores are normally between 0 and 1.
   */
  const confidencePercent =
    confidence <= 1
      ? Math.round(confidence * 100)
      : Math.round(confidence);

  const confidenceLabel =
    confidencePercent >= 80
      ? "High confidence"
      : confidencePercent >= 50
        ? "Moderate confidence"
        : "Low confidence";

  const medicinalProperties =
    benefits?.medicinal_properties || [];

  const potentialUses =
    benefits?.potential_uses ||
    benefits?.uses ||
    [];

  const diseases =
    benefits?.diseases ||
    benefits?.conditions ||
    [];

  const safetyNotes =
    benefits?.safety_notes ||
    benefits?.warnings ||
    [];

  const hasInformation =
    medicinalProperties.length > 0 ||
    potentialUses.length > 0 ||
    diseases.length > 0 ||
    Boolean(benefits?.description);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable
            style={styles.headerButton}
            onPress={() =>
              router.replace("/(tabs)/scan")
            }
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#172018"
            />
          </Pressable>

          <Text style={styles.headerTitle}>
            Identification
          </Text>

          <Pressable style={styles.headerButton}>
            <Ionicons
              name="bookmark-outline"
              size={21}
              color="#2E7D32"
            />
          </Pressable>
        </View>

        {/* CAPTURED IMAGE */}
        {image ? (
          <Image
            source={{ uri: image }}
            style={styles.resultImage}
            resizeMode="cover"
          />
        ) : null}

        {/* RESULT */}
        <View style={styles.resultHeader}>
          <View style={styles.confidenceBadge}>
            <Ionicons
              name="checkmark-circle"
              size={17}
              color="#2E7D32"
            />

            <Text style={styles.confidenceText}>
              {confidencePercent}% ·{" "}
              {confidenceLabel}
            </Text>
          </View>

          <Text style={styles.commonName}>
            {commonName}
          </Text>

          <Text style={styles.scientificName}>
            {scientificName}
          </Text>
        </View>

        {/* LOW CONFIDENCE NOTICE */}
        {confidencePercent < 50 && (
          <View style={styles.lowConfidenceCard}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#A66A00"
            />

            <Text style={styles.lowConfidenceText}>
              The identification confidence is low.
              Try taking another photo with one clear
              leaf, good lighting, and minimal background
              clutter.
            </Text>
          </View>
        )}

        <View style={styles.divider} />

        {/* DESCRIPTION */}
        <Text style={styles.sectionTitle}>
          About this plant
        </Text>

        {benefits?.description ? (
          <Text style={styles.bodyText}>
            {benefits.description}
          </Text>
        ) : (
          <Text style={styles.bodyText}>
            {commonName} was identified from the leaf
            image using the plant recognition service.
          </Text>
        )}

        {/* MEDICINAL PROPERTIES */}
        {medicinalProperties.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Medicinal properties
            </Text>

            <View style={styles.card}>
              {medicinalProperties.map(
                (property, index) => (
                  <View
                    key={`${property}-${index}`}
                    style={styles.listItem}
                  >
                    <View style={styles.bullet}>
                      <Ionicons
                        name="leaf-outline"
                        size={14}
                        color="#2E7D32"
                      />
                    </View>

                    <Text style={styles.listText}>
                      {property}
                    </Text>
                  </View>
                )
              )}
            </View>
          </>
        )}

        {/* POTENTIAL USES */}
        {potentialUses.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Potential uses
            </Text>

            <View style={styles.card}>
              {potentialUses.map(
                (use, index) => (
                  <View
                    key={`${use}-${index}`}
                    style={styles.listItem}
                  >
                    <View style={styles.bullet}>
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color="#2E7D32"
                      />
                    </View>

                    <Text style={styles.listText}>
                      {use}
                    </Text>
                  </View>
                )
              )}
            </View>
          </>
        )}

        {/* DISEASES / CONDITIONS */}
        {diseases.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Conditions this plant may help with
            </Text>

            <View style={styles.conditionsContainer}>
              {diseases.map(
                (disease, index) => (
                  <View
                    key={`${disease}-${index}`}
                    style={styles.conditionTag}
                  >
                    <Text
                      style={styles.conditionText}
                    >
                      {disease}
                    </Text>
                  </View>
                )
              )}
            </View>
          </>
        )}

        {/* NO INFORMATION */}
        {!hasInformation && (
          <View style={styles.infoCard}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#2E7D32"
            />

            <Text style={styles.infoText}>
              Plant identification was returned, but
              additional plant information is not
              available in the current database.
            </Text>
          </View>
        )}

        {/* SAFETY */}
        <View style={styles.warningCard}>
          <Ionicons
            name="warning-outline"
            size={21}
            color="#A66A00"
          />

          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>
              Important
            </Text>

            {safetyNotes.length > 0 ? (
              safetyNotes.map(
                (note, index) => (
                  <Text
                    key={`${note}-${index}`}
                    style={styles.warningText}
                  >
                    • {note}
                  </Text>
                )
              )
            ) : (
              <Text style={styles.warningText}>
                Plant information is provided for
                educational purposes. It should not
                replace advice from a qualified medical
                professional.
              </Text>
            )}
          </View>
        </View>

        {/* ALTERNATIVES */}
        {result.alternatives &&
          result.alternatives.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>
                Other possible matches
              </Text>

              <View style={styles.card}>
                {result.alternatives
                  .slice(0, 3)
                  .map((alternative, index) => {
                    const score =
                      alternative.score ?? 0;

                    const percent =
                      score <= 1
                        ? Math.round(score * 100)
                        : Math.round(score);

                    return (
                      <View
                        key={`${alternative.scientific_name}-${index}`}
                        style={styles.alternative}
                      >
                        <View
                          style={
                            styles.alternativeIcon
                          }
                        >
                          <Text
                            style={
                              styles.alternativeNumber
                            }
                          >
                            {index + 1}
                          </Text>
                        </View>

                        <View
                          style={
                            styles.alternativeInfo
                          }
                        >
                          <Text
                            style={
                              styles.alternativeName
                            }
                          >
                            {alternative
                              .common_names?.[0] ||
                              alternative.scientific_name ||
                              "Unknown"}
                          </Text>

                          <Text
                            style={
                              styles.alternativeScientific
                            }
                          >
                            {
                              alternative.scientific_name
                            }
                          </Text>
                        </View>

                        <Text
                          style={
                            styles.alternativeScore
                          }
                        >
                          {percent}%
                        </Text>
                      </View>
                    );
                  })}
              </View>
            </>
          )}

        {/* SCAN AGAIN */}
        <Pressable
          style={styles.scanAgainButton}
          onPress={() =>
            router.replace("/(tabs)/scan")
          }
        >
          <Ionicons
            name="camera-outline"
            size={20}
            color="#FFFFFF"
          />

          <Text style={styles.scanAgainText}>
            Scan another plant
          </Text>
        </Pressable>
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
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172018",
  },

  resultImage: {
    width: "100%",
    height: 270,
    borderRadius: 25,
    marginTop: 10,
    marginBottom: 20,
  },

  resultHeader: {
    alignItems: "center",
  },

  confidenceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
    marginBottom: 12,
  },

  confidenceText: {
    color: "#2E7D32",
    fontSize: 12,
    fontWeight: "800",
  },

  commonName: {
    fontSize: 30,
    fontWeight: "800",
    color: "#172018",
    textAlign: "center",
  },

  scientificName: {
    fontSize: 14,
    color: "#718071",
    fontStyle: "italic",
    marginTop: 5,
    textAlign: "center",
  },

  lowConfidenceCard: {
    backgroundColor: "#FFF5E6",
    borderRadius: 18,
    padding: 15,
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },

  lowConfidenceText: {
    flex: 1,
    color: "#795B2D",
    fontSize: 12,
    lineHeight: 18,
  },

  divider: {
    height: 1,
    backgroundColor: "#E1E7DF",
    marginVertical: 25,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 10,
    marginTop: 6,
  },

  bodyText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#687368",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#E6EBE4",
  },

  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 13,
  },

  bullet: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  listText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: "#4E584E",
    paddingTop: 3,
  },

  conditionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 22,
  },

  conditionTag: {
    backgroundColor: "#EAF4E9",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },

  conditionText: {
    color: "#38623B",
    fontSize: 12,
    fontWeight: "700",
  },

  infoCard: {
    backgroundColor: "#EAF4E9",
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },

  infoText: {
    flex: 1,
    color: "#4E604F",
    fontSize: 13,
    lineHeight: 20,
  },

  warningCard: {
    backgroundColor: "#FFF5E6",
    borderRadius: 18,
    padding: 15,
    flexDirection: "row",
    gap: 10,
    marginBottom: 22,
  },

  warningContent: {
    flex: 1,
  },

  warningTitle: {
    color: "#795B2D",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 4,
  },

  warningText: {
    color: "#795B2D",
    fontSize: 11,
    lineHeight: 17,
    marginBottom: 2,
  },

  alternative: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },

  alternativeIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  alternativeNumber: {
    color: "#2E7D32",
    fontSize: 12,
    fontWeight: "800",
  },

  alternativeInfo: {
    flex: 1,
  },

  alternativeName: {
    fontSize: 13,
    fontWeight: "800",
    color: "#263126",
  },

  alternativeScientific: {
    fontSize: 11,
    color: "#899289",
    fontStyle: "italic",
    marginTop: 2,
  },

  alternativeScore: {
    color: "#2E7D32",
    fontSize: 12,
    fontWeight: "800",
  },

  scanAgainButton: {
    height: 55,
    borderRadius: 17,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 5,
  },

  scanAgainText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});