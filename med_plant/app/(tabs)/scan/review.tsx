import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import AnalysisAnimation from './components/AnalysisAnimation';
import { identifyPlant } from './services/plantApi';

export default function ReviewScreen() {
  const { uri } = useLocalSearchParams<{ uri: string }>();

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const analyzePlant = async () => {
    if (!uri || analyzing) {
      return;
    }

    try {
      setAnalyzing(true);

      const data = await identifyPlant(uri);

      setResult(data);
    } catch (error) {
      Alert.alert(
        'Analysis failed',
        error instanceof Error
          ? error.message
          : 'Unable to identify this plant.',
      );
    } finally {
      setAnalyzing(false);
    }
  };

  // Analysis animation
  if (analyzing) {
    return <AnalysisAnimation imageUri={uri} />;
  }

  // Result
  if (result?.success) {
    const plant = result.best_match;

    return (
      <SafeAreaView style={styles.resultScreen}>
        <ScrollView contentContainerStyle={styles.resultContent}>

          <View style={styles.resultImageContainer}>
            <Image
              source={{ uri }}
              style={styles.resultImage}
            />

            <View style={styles.successBadge}>
              <Ionicons
                name="checkmark"
                size={18}
                color="#FFFFFF"
              />
            </View>
          </View>

          <Text style={styles.resultLabel}>
            IDENTIFIED PLANT
          </Text>

          <Text style={styles.plantName}>
            {plant?.common_names?.[0] || 'Unknown plant'}
          </Text>

          <Text style={styles.scientificName}>
            {plant?.scientific_name || 'Scientific name unavailable'}
          </Text>

          {/* Confidence */}
          <View style={styles.confidenceCard}>

            <View style={styles.confidenceIcon}>
              <Ionicons
                name="analytics-outline"
                size={21}
                color="#2E7D32"
              />
            </View>

            <View>
              <Text style={styles.confidenceLabel}>
                Identification confidence
              </Text>

              <Text style={styles.confidenceValue}>
                {Math.round(
                  (plant?.confidence || 0) * 100,
                )}
                %
              </Text>
            </View>

          </View>

          {/* Medicinal benefits */}
          {result.benefits && (
            <View style={styles.infoCard}>

              <View style={styles.sectionHeader}>
                <Ionicons
                  name="leaf-outline"
                  size={20}
                  color="#2E7D32"
                />

                <Text style={styles.sectionTitle}>
                  Medicinal information
                </Text>
              </View>

              <Text style={styles.infoText}>
                {typeof result.benefits === 'string'
                  ? result.benefits
                  : JSON.stringify(
                      result.benefits,
                      null,
                      2,
                    )}
              </Text>

            </View>
          )}

          <Pressable
            style={styles.scanAgainButton}
            onPress={() =>
              router.replace('/(tabs)/scan')
            }
          >
            <Ionicons
              name="scan-outline"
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

  // Review screen
  return (
    <SafeAreaView style={styles.screen}>

      <View style={styles.header}>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#172117"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Review photo
        </Text>

        <View style={{ width: 44 }} />

      </View>

      <View style={styles.previewContainer}>

        {uri ? (
          <Image
            source={{ uri }}
            style={styles.preview}
            resizeMode="cover"
          />
        ) : (
          <Text>No image selected</Text>
        )}

      </View>

      <View style={styles.bottom}>

        <Text style={styles.reviewTitle}>
          Ready to identify?
        </Text>

        <Text style={styles.reviewText}>
          Make sure the leaf is visible and sharp.
          We'll analyze the photo and find the
          closest plant match.
        </Text>

        <View style={styles.actions}>

          <Pressable
            style={styles.retakeButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="camera-outline"
              size={20}
              color="#2E7D32"
            />

            <Text style={styles.retakeText}>
              Retake
            </Text>
          </Pressable>

          <Pressable
            style={styles.analyzeButton}
            onPress={analyzePlant}
          >
            <Ionicons
              name="sparkles-outline"
              size={20}
              color="#FFFFFF"
            />

            <Text style={styles.analyzeText}>
              Analyze plant
            </Text>
          </Pressable>

        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7FAF5',
  },

  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172117',
  },

  previewContainer: {
    flex: 1,
    marginHorizontal: 18,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#E8EEE5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  preview: {
    width: '100%',
    height: '100%',
  },

  bottom: {
    padding: 22,
    paddingBottom: 18,
  },

  reviewTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#172117',
  },

  reviewText: {
    color: '#697269',
    lineHeight: 21,
    marginTop: 7,
    marginBottom: 18,
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
  },

  retakeButton: {
    flex: 0.38,
    borderRadius: 17,
    backgroundColor: '#E6F2E4',
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  retakeText: {
    color: '#2E7D32',
    fontWeight: '800',
  },

  analyzeButton: {
    flex: 0.62,
    borderRadius: 17,
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  analyzeText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  resultScreen: {
    flex: 1,
    backgroundColor: '#F7FAF5',
  },

  resultContent: {
    padding: 20,
    paddingBottom: 35,
  },

  resultImageContainer: {
    height: 300,
    borderRadius: 28,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E8EEE5',
  },

  resultImage: {
    width: '100%',
    height: '100%',
  },

  successBadge: {
    position: 'absolute',
    right: 14,
    top: 14,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#2E7D32',
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultLabel: {
    color: '#2E7D32',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginTop: 22,
  },

  plantName: {
    color: '#172117',
    fontSize: 30,
    fontWeight: '900',
    marginTop: 4,
  },

  scientificName: {
    color: '#697269',
    fontSize: 15,
    fontStyle: 'italic',
    marginTop: 3,
  },

  confidenceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 15,
    marginTop: 18,
    gap: 12,
  },

  confidenceIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#E6F2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  confidenceLabel: {
    color: '#697269',
    fontSize: 12,
    fontWeight: '700',
  },

  confidenceValue: {
    color: '#2E7D32',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 1,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 17,
    marginTop: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172117',
  },

  infoText: {
    color: '#5F685F',
    lineHeight: 20,
    marginTop: 10,
  },

  scanAgainButton: {
    marginTop: 18,
    borderRadius: 17,
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  scanAgainText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },

  permissionScreen: {
    flex: 1,
    backgroundColor: '#F7FAF5',
  },
});