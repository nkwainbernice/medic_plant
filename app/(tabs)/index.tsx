import { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Leaf, TrendingUp, ArrowRight, Sparkles } from 'lucide-react-native';
import { supabase, type Plant } from '@/lib/supabase';
import { colors, spacing, radius, typography } from '@/lib/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 3) / 2;

const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Herbs', value: 'herb' },
  { label: 'Flowers', value: 'flower' },
  { label: 'Trees', value: 'tree' },
  { label: 'Roots', value: 'root' },
  { label: 'Succulents', value: 'succulent' },
];

export default function DiscoverScreen() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const fetchPlants = useCallback(async () => {
    try {
      setError(null);
      const { data, error: fetchError } = await supabase
        .from('plants')
        .select('*')
        .order('common_name');
      if (fetchError) throw fetchError;
      setPlants(data || []);
    } catch (err) {
      setError('Unable to load plants. Please check your connection and try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPlants();
  }, [fetchPlants]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchPlants();
  }, [fetchPlants]);

  const filteredPlants =
    activeCategory === 'all'
      ? plants
      : plants.filter((p) => p.category === activeCategory);

  const featuredPlants = plants.slice(0, 5);

  const renderPlantCard = ({ item }: { item: Plant }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push(`/plant/${item.id}`)}
    >
      <Image source={{ uri: item.image_url }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.common_name}
        </Text>
        <Text style={styles.cardSubtitle} numberOfLines={1}>
          {item.scientific_name}
        </Text>
        <View style={styles.cardTags}>
          {item.medicinal_properties.slice(0, 2).map((prop, idx) => (
            <View key={idx} style={styles.tag}>
              <Text style={styles.tagText}>{prop}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary[600]} />
        <Text style={styles.loadingText}>Loading medicinal plants...</Text>
      </SafeAreaView>
    );
  }

  if (error && plants.length === 0) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPlants}>
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome to</Text>
          <Text style={styles.title}>MediPlant</Text>
          <Text style={styles.subtitle}>
            Discover the healing power of nature. Explore medicinal plants and
            their therapeutic properties.
          </Text>
        </View>

        {featuredPlants.length > 0 && (
          <View style={styles.featuredSection}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionHeaderLeft}>
                <Sparkles size={20} color={colors.accent[600]} />
                <Text style={styles.sectionTitle}>Featured Plants</Text>
              </View>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredScroll}
            >
              {featuredPlants.map((plant) => (
                <TouchableOpacity
                  key={plant.id}
                  style={styles.featuredCard}
                  activeOpacity={0.85}
                  onPress={() => router.push(`/plant/${plant.id}`)}
                >
                  <Image
                    source={{ uri: plant.image_url }}
                    style={styles.featuredImage}
                  />
                  <View style={styles.featuredOverlay} />
                  <View style={styles.featuredContent}>
                    <Text style={styles.featuredTitle} numberOfLines={1}>
                      {plant.common_name}
                    </Text>
                    <Text style={styles.featuredSubtitle} numberOfLines={1}>
                      {plant.scientific_name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.value}
                style={[
                  styles.categoryChip,
                  activeCategory === cat.value && styles.categoryChipActive,
                ]}
                onPress={() => setActiveCategory(cat.value)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === cat.value && styles.categoryTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.allPlantsSection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <Leaf size={20} color={colors.primary[600]} />
              <Text style={styles.sectionTitle}>
                {activeCategory === 'all' ? 'All Plants' : `${CATEGORIES.find((c) => c.value === activeCategory)?.label}`}
              </Text>
            </View>
            <Text style={styles.countText}>{filteredPlants.length} species</Text>
          </View>

          {filteredPlants.length === 0 ? (
            <View style={styles.emptyCategory}>
              <Text style={styles.emptyCategoryText}>
                No plants in this category yet.
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredPlants}
              renderItem={renderPlantCard}
              keyExtractor={(item) => item.id}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={styles.row}
              contentContainerStyle={styles.grid}
            />
          )}
        </View>

        <View style={styles.identifyBanner}>
          <View style={styles.identifyBannerContent}>
            <View style={styles.identifyBannerLeft}>
              <TrendingUp size={24} color={colors.neutral[0]} />
              <Text style={styles.identifyBannerTitle}>
                Identify a Plant
              </Text>
              <Text style={styles.identifyBannerText}>
                Use your camera to identify medicinal plants instantly
              </Text>
            </View>
            <TouchableOpacity
              style={styles.identifyButton}
              onPress={() => router.push('/(tabs)/identify')}
            >
              <Text style={styles.identifyButtonText}>Start</Text>
              <ArrowRight size={16} color={colors.primary[700]} />
            </TouchableOpacity>
          </View>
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
  loadingText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[500],
    marginTop: spacing.md,
  },
  errorText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.error[600],
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  retryButton: {
    backgroundColor: colors.primary[600],
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
  retryText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.md,
    color: colors.neutral[0],
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  greeting: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[500],
  },
  title: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxxl,
    color: colors.primary[800],
    marginTop: spacing.xs,
  },
  subtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  featuredSection: {
    marginTop: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sectionTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[800],
  },
  countText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[400],
  },
  featuredScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  featuredCard: {
    width: width * 0.6,
    height: 180,
    borderRadius: radius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  featuredContent: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    right: spacing.md,
  },
  featuredTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[0],
  },
  featuredSubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[200],
    fontStyle: 'italic',
    marginTop: 2,
  },
  categoriesSection: {
    marginTop: spacing.lg,
  },
  categoriesScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.neutral[100],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  categoryChipActive: {
    backgroundColor: colors.primary[600],
    borderColor: colors.primary[600],
  },
  categoryText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
  },
  categoryTextActive: {
    color: colors.neutral[0],
  },
  allPlantsSection: {
    marginTop: spacing.lg,
  },
  row: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  grid: {
    paddingHorizontal: spacing.lg,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  cardImage: {
    width: '100%',
    height: 130,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: spacing.md,
  },
  cardTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.sm,
    color: colors.neutral[800],
  },
  cardSubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[400],
    fontStyle: 'italic',
    marginTop: 2,
  },
  cardTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  tag: {
    backgroundColor: colors.primary[50],
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  tagText: {
    fontFamily: typography.body,
    fontSize: 10,
    color: colors.primary[700],
  },
  emptyCategory: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  emptyCategoryText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[400],
  },
  identifyBanner: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.primary[700],
  },
  identifyBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  identifyBannerLeft: {
    flex: 1,
    marginRight: spacing.md,
  },
  identifyBannerTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[0],
    marginTop: spacing.sm,
  },
  identifyBannerText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.primary[100],
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  identifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.neutral[0],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
  identifyButtonText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.primary[700],
  },
});
