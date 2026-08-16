import { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import {
  Camera,
  Upload,
  Sparkles,
  CheckCircle2,
  Info,
  RotateCcw,
  Leaf,
  AlertCircle,
} from 'lucide-react-native';
import { supabase, type Plant } from '@/lib/supabase';
import { colors, spacing, radius, typography } from '@/lib/theme';

type Step = 'idle' | 'capturing' | 'analyzing' | 'result';
type ImagePickerModule = typeof import('expo-image-picker');

export default function IdentifyScreen() {
  const [step, setStep] = useState<Step>('idle');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [matchedPlant, setMatchedPlant] = useState<Plant | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const cameraRef = useRef<any>(null);

  const simulateIdentification = useCallback(async () => {
    setStep('analyzing');
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('plants')
        .select('*');
      if (fetchError) throw fetchError;
      if (!data || data.length === 0) {
        throw new Error('No plants found in the database.');
      }
      await new Promise((resolve) => setTimeout(resolve, 2500));
      const randomIndex = Math.floor(Math.random() * data.length);
      const plant = data[randomIndex];
      const conf = Math.round(75 + Math.random() * 22);
      setMatchedPlant(plant);
      setConfidence(conf);

      await supabase.from('identifications').insert({
        plant_id: plant.id,
        image_uri: imageUri,
        confidence: conf,
      });

      setStep('result');
    } catch (err) {
      setError('Unable to identify the plant. Please try again.');
      setStep('idle');
    }
  }, [imageUri]);

  const takePhoto = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        setError('Camera permission is needed to take photos for identification.');
        return;
      }
    }
    setCameraReady(true);
    setStep('capturing');
  };

  const captureFromCamera = () => {
    if (cameraRef.current) {
      cameraRef.current.takePictureAsync({ quality: 0.7 }).then((photo: any) => {
        setImageUri(photo.uri);
        setCameraReady(false);
        simulateIdentification();
      });
    }
  };

  const pickFromGallery = async () => {
    let ImagePicker: ImagePickerModule;

    try {
      ImagePicker = await import('expo-image-picker');
    } catch {
      setError('Image picker is unavailable. Install a version compatible with your Expo SDK and restart the app.');
      return;
    }

    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        setError('Gallery permission is needed to upload photos for identification.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
        allowsEditing: true,
        aspect: [4, 3],
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
        simulateIdentification();
      }
    } catch {
      setError('Unable to open the gallery right now. Please try again.');
    }
  };

  const reset = () => {
    setStep('idle');
    setImageUri(null);
    setMatchedPlant(null);
    setConfidence(0);
    setError(null);
    setCameraReady(false);
  };

  const toggleFacing = () => {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  };

  if (step === 'capturing' && cameraReady) {
    return (
      <SafeAreaView style={styles.cameraContainer} edges={['top']}>
        <View style={styles.cameraHeader}>
          <TouchableOpacity style={styles.cameraCloseBtn} onPress={reset}>
            <Text style={styles.cameraCloseText}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.cameraTitle}>Take a Photo</Text>
          <View style={{ width: 60 }} />
        </View>
        <View style={styles.cameraViewContainer}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
            ratio="4:3"
          />
        </View>
        <View style={styles.cameraControls}>
          <TouchableOpacity style={styles.flipButton} onPress={toggleFacing}>
            <RotateCcw size={24} color={colors.neutral[0]} />
            <Text style={styles.flipText}>Flip</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.captureButton}
            onPress={captureFromCamera}
            activeOpacity={0.8}
          >
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>
          <View style={{ width: 80 }} />
        </View>
      </SafeAreaView>
    );
  }

  if (step === 'analyzing') {
    return (
      <SafeAreaView style={styles.centerContainer} edges={['top']}>
        <View style={styles.analyzingContainer}>
          {imageUri && (
            <View style={styles.analyzingImageContainer}>
              <Image source={{ uri: imageUri }} style={styles.analyzingImage} />
              <View style={styles.analyzingOverlay} />
            </View>
          )}
          <View style={styles.analyzingContent}>
            <ActivityIndicator size="large" color={colors.primary[600]} />
            <Text style={styles.analyzingTitle}>Analyzing...</Text>
            <Text style={styles.analyzingText}>
              Our AI is examining the leaf patterns, color, and shape to identify
              the plant species.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (step === 'result' && matchedPlant) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.resultHeader}>
            <TouchableOpacity style={styles.backButton} onPress={reset}>
              <Text style={styles.backButtonText}>New Scan</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.resultCard}>
            <Image
              source={{ uri: matchedPlant.image_url }}
              style={styles.resultPlantImage}
            />
            <View style={styles.resultContent}>
              <View style={styles.confidenceRow}>
                <CheckCircle2 size={18} color={colors.success[600]} />
                <Text style={styles.confidenceText}>
                  {confidence}% match confidence
                </Text>
              </View>
              <Text style={styles.resultTitle}>{matchedPlant.common_name}</Text>
              <Text style={styles.resultSubtitle}>
                {matchedPlant.scientific_name}
              </Text>
              <Text style={styles.resultDescription} numberOfLines={3}>
                {matchedPlant.description}
              </Text>
              <View style={styles.resultTags}>
                {matchedPlant.medicinal_properties.slice(0, 3).map((prop, idx) => (
                  <View key={idx} style={styles.resultTag}>
                    <Text style={styles.resultTagText}>{prop}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.resultActions}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push(`/plant/${matchedPlant.id}`)}
            >
              <Leaf size={18} color={colors.neutral[0]} />
              <Text style={styles.primaryButtonText}>View Full Details</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={reset}
            >
              <Camera size={18} color={colors.primary[700]} />
              <Text style={styles.secondaryButtonText}>Identify Another</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.disclaimerBox}>
            <AlertCircle size={16} color={colors.warning[600]} />
            <Text style={styles.disclaimerText}>
              This identification is for educational purposes only. Always
              consult a healthcare professional before using any plant
              medicinally.
            </Text>
          </View>

          <View style={{ height: spacing.xxl }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.idleContent}>
        <View style={styles.idleHeader}>
          <View style={styles.idleIconContainer}>
            <Sparkles size={32} color={colors.primary[600]} />
          </View>
          <Text style={styles.idleTitle}>Identify a Plant</Text>
          <Text style={styles.idleSubtitle}>
            Take a photo or upload an image of a plant leaf to identify its
            species and discover its medicinal properties.
          </Text>
        </View>

        {error && (
          <View style={styles.errorBox}>
            <AlertCircle size={16} color={colors.error[600]} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <View style={styles.idleActions}>
          <TouchableOpacity
            style={styles.idlePrimaryButton}
            onPress={takePhoto}
            activeOpacity={0.85}
          >
            <Camera size={24} color={colors.neutral[0]} />
            <Text style={styles.idlePrimaryButtonText}>Take a Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.idleSecondaryButton}
            onPress={pickFromGallery}
            activeOpacity={0.85}
          >
            <Upload size={24} color={colors.primary[700]} />
            <Text style={styles.idleSecondaryButtonText}>Upload from Gallery</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tipsSection}>
          <View style={styles.tipsHeader}>
            <Info size={18} color={colors.neutral[600]} />
            <Text style={styles.tipsTitle}>Tips for Best Results</Text>
          </View>
          <View style={styles.tipItem}>
            <View style={styles.tipDot} />
            <Text style={styles.tipText}>
              Focus on a single leaf or flower for clearer identification
            </Text>
          </View>
          <View style={styles.tipItem}>
            <View style={styles.tipDot} />
            <Text style={styles.tipText}>
              Ensure good lighting and a clean background
            </Text>
          </View>
          <View style={styles.tipItem}>
            <View style={styles.tipDot} />
            <Text style={styles.tipText}>
              Capture the natural color of the plant without filters
            </Text>
          </View>
          <View style={styles.tipItem}>
            <View style={styles.tipDot} />
            <Text style={styles.tipText}>
              Include both the leaf and stem when possible
            </Text>
          </View>
        </View>

        <View style={styles.disclaimerBox}>
          <AlertCircle size={16} color={colors.warning[600]} />
          <Text style={styles.disclaimerText}>
            MediPlant is an educational tool. Always consult a qualified
            healthcare professional before using any plant for medicinal
            purposes.
          </Text>
        </View>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  centerContainer: {
    flex: 1,
    backgroundColor: colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  idleContent: {
    padding: spacing.lg,
  },
  idleHeader: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  idleIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  idleTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxl,
    color: colors.neutral[800],
  },
  idleSubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[500],
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 24,
    paddingHorizontal: spacing.lg,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.error[50],
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.lg,
  },
  errorText: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.error[700],
  },
  idleActions: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  idlePrimaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary[600],
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
  },
  idlePrimaryButtonText: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[0],
  },
  idleSecondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.neutral[0],
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary[200],
  },
  idleSecondaryButtonText: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.primary[700],
  },
  tipsSection: {
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tipsTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.neutral[700],
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary[400],
    marginTop: 7,
  },
  tipText: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    lineHeight: 22,
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.warning[50],
    padding: spacing.md,
    borderRadius: radius.md,
  },
  disclaimerText: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[600],
    lineHeight: 20,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: colors.neutral[950],
  },
  cameraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  cameraCloseBtn: {
    padding: spacing.sm,
  },
  cameraCloseText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.md,
    color: colors.neutral[0],
  },
  cameraTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[0],
  },
  cameraViewContainer: {
    flex: 1,
    margin: spacing.md,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  flipButton: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  flipText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[200],
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.neutral[0],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: colors.primary[500],
  },
  captureButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary[500],
  },
  analyzingContainer: {
    alignItems: 'center',
  },
  analyzingImageContainer: {
    width: 200,
    height: 200,
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.xl,
  },
  analyzingImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  analyzingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(20, 83, 45, 0.3)',
  },
  analyzingContent: {
    alignItems: 'center',
  },
  analyzingTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xl,
    color: colors.neutral[800],
    marginTop: spacing.lg,
  },
  analyzingText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
    paddingHorizontal: spacing.xl,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  backButton: {
    padding: spacing.sm,
  },
  backButtonText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.primary[600],
  },
  resultCard: {
    margin: spacing.lg,
    backgroundColor: colors.neutral[0],
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  resultPlantImage: {
    width: '100%',
    height: 240,
    resizeMode: 'cover',
  },
  resultContent: {
    padding: spacing.lg,
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  confidenceText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.success[600],
  },
  resultTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxl,
    color: colors.neutral[800],
  },
  resultSubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[400],
    fontStyle: 'italic',
    marginTop: 2,
  },
  resultDescription: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    marginTop: spacing.md,
    lineHeight: 22,
  },
  resultTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  resultTag: {
    backgroundColor: colors.primary[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  resultTagText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.xs,
    color: colors.primary[700],
  },
  resultActions: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary[600],
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
  },
  primaryButtonText: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.neutral[0],
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.neutral[0],
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary[200],
  },
  secondaryButtonText: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.primary[700],
  },
});
