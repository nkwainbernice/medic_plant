import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Share,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import {
  ChevronLeft,
  Share2,
  Leaf,
  Heart,
  FlaskConical,
  MapPin,
  AlertTriangle,
  Pill,
  BookOpen,
  Sparkles,
} from 'lucide-react-native';
import { supabase, type Plant } from '@/lib/supabase';
import { colors, spacing, radius, typography } from '@/lib/theme';

export default function PlantDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlant = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('plants')
          .select('*')
          .eq('id', id)
          .maybeSingle();
        if (fetchError) throw fetchError;
        if (!data) {
          setError('Plant not found.');
          return;
        }
        setPlant(data);
      } catch (err) {
        setError('Unable to load plant details. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchPlant();
  }, [id]);

  const handleShare = async () => {
    if (!plant) return;
    try {
      await Share.share({
        message: `${plant.common_name} (${plant.scientific_name})\n\nMedicinal properties: ${plant.medicinal_properties.join(', ')}\n\nLearn more with MediPlant.`,
      });
    } catch (err) {
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary[600]} />
      </SafeAreaView>
    );
  }

  if (error || !plant) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Plant not found.'}</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageHeader}>
        <Image source={{ uri: plant.image_url }} style={styles.heroImage} />
        <View style={styles.heroOverlay} />
        <View style={styles.heroNav}>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => router.back()}
          >
            <ChevronLeft size={24} color={colors.neutral[0]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton} onPress={handleShare}>
            <Share2 size={20} color={colors.neutral[0]} />
          </TouchableOpacity>
        </View>
        <View style={styles.heroContent}>
          <View style={styles.categoryBadge}>
            <Leaf size={12} color={colors.neutral[0]} />
            <Text style={styles.categoryText}>{plant.category}</Text>
          </View>
          <Text style={styles.heroTitle}>{plant.common_name}</Text>
          <Text style={styles.heroSubtitle}>{plant.scientific_name}</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {plant.family && (
          <View style={styles.familyRow}>
            <Text style={styles.familyLabel}>Family:</Text>
            <Text style={styles.familyValue}>{plant.family}</Text>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <BookOpen size={18} color={colors.primary[600]} />
            <Text style={styles.sectionTitle}>Description</Text>
          </View>
          <Text style={styles.sectionText}>{plant.description}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Sparkles size={18} color={colors.primary[600]} />
            <Text style={styles.sectionTitle}>Medicinal Properties</Text>
          </View>
          <View style={styles.tagsContainer}>
            {plant.medicinal_properties.map((prop, idx) => (
              <View key={idx} style={styles.propertyTag}>
                <Text style={styles.propertyTagText}>{prop}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Heart size={18} color={colors.error[500]} />
            <Text style={styles.sectionTitle}>Diseases & Conditions Treated</Text>
          </View>
          <View style={styles.tagsContainer}>
            {plant.diseases_treated.map((disease, idx) => (
              <View key={idx} style={styles.diseaseTag}>
                <Text style={styles.diseaseTagText}>{disease}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FlaskConical size={18} color={colors.secondary[600]} />
            <Text style={styles.sectionTitle}>Preparation Methods</Text>
          </View>
          {plant.preparation_methods.map((method, idx) => (
            <View key={idx} style={styles.listItem}>
              <View style={styles.listDot} />
              <Text style={styles.listText}>{method}</Text>
            </View>
          ))}
        </View>

        {plant.habitat && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MapPin size={18} color={colors.accent[600]} />
              <Text style={styles.sectionTitle}>Habitat</Text>
            </View>
            <Text style={styles.sectionText}>{plant.habitat}</Text>
          </View>
        )}

        {plant.caution && (
          <View style={styles.cautionSection}>
            <View style={styles.cautionHeader}>
              <AlertTriangle size={18} color={colors.warning[600]} />
              <Text style={styles.cautionTitle}>Caution & Safety</Text>
            </View>
            <Text style={styles.cautionText}>{plant.caution}</Text>
          </View>
        )}

        <View style={styles.disclaimerBox}>
          <Pill size={16} color={colors.neutral[400]} />
          <Text style={styles.disclaimerText}>
            This information is for educational purposes only. Always consult a
            qualified healthcare professional before using any plant medicinally.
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    padding: spacing.xl,
  },
  imageHeader: {
    height: 320,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  heroNav: {
    position: 'absolute',
    top: spacing.xl,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContent: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: 'rgba(22, 163, 74, 0.85)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.xs,
    color: colors.neutral[0],
    textTransform: 'capitalize',
  },
  heroTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxxl,
    color: colors.neutral[0],
    marginTop: spacing.sm,
  },
  heroSubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[200],
    fontStyle: 'italic',
    marginTop: 2,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  familyRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  familyLabel: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
  },
  familyValue: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[700],
    fontStyle: 'italic',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[800],
  },
  sectionText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    lineHeight: 24,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  propertyTag: {
    backgroundColor: colors.primary[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  propertyTagText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.primary[700],
  },
  diseaseTag: {
    backgroundColor: colors.error[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.error[100],
  },
  diseaseTagText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.error[700],
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  listDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.secondary[400],
    marginTop: 7,
  },
  listText: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    lineHeight: 22,
  },
  cautionSection: {
    backgroundColor: colors.warning[50],
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.warning[100],
  },
  cautionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  cautionTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.warning[700],
  },
  cautionText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[700],
    lineHeight: 22,
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.neutral[100],
    padding: spacing.md,
    borderRadius: radius.md,
  },
  disclaimerText: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[500],
    lineHeight: 20,
  },
  errorText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.error[600],
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  backButton: {
    backgroundColor: colors.primary[600],
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
  backButtonText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.md,
    color: colors.neutral[0],
  },
});
