import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Search, X, Leaf, Filter } from 'lucide-react-native';
import { supabase, type Plant } from '@/lib/supabase';
import { colors, spacing, radius, typography } from '@/lib/theme';

const PROPERTIES = [
  'Anti-inflammatory',
  'Antioxidant',
  'Antibacterial',
  'Antiviral',
  'Antifungal',
  'Calming',
  'Immune-boosting',
  'Digestive aid',
  'Wound healing',
  'Pain relief',
  'Sleep aid',
  'Anti-anxiety',
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [plants, setPlants] = useState<Plant[]>([]);
  const [filtered, setFiltered] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProp, setSelectedProp] = useState<string | null>(null);

  const fetchPlants = useCallback(async () => {
    try {
      const { data, error } = await supabase.from('plants').select('*');
      if (error) throw error;
      setPlants(data || []);
      setFiltered(data || []);
    } catch (err) {
      setPlants([]);
      setFiltered([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlants();
  }, [fetchPlants]);

  useEffect(() => {
    let result = plants;
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.common_name.toLowerCase().includes(q) ||
          p.scientific_name.toLowerCase().includes(q) ||
          p.diseases_treated.some((d) => d.toLowerCase().includes(q)) ||
          p.medicinal_properties.some((prop) => prop.toLowerCase().includes(q))
      );
    }
    if (selectedProp) {
      result = result.filter((p) => p.medicinal_properties.includes(selectedProp));
    }
    setFiltered(result);
  }, [query, selectedProp, plants]);

  const renderPlant = ({ item }: { item: Plant }) => (
    <TouchableOpacity
      style={styles.resultCard}
      activeOpacity={0.85}
      onPress={() => router.push(`/plant/${item.id}`)}
    >
      <Image source={{ uri: item.image_url }} style={styles.resultImage} />
      <View style={styles.resultContent}>
        <Text style={styles.resultTitle} numberOfLines={1}>
          {item.common_name}
        </Text>
        <Text style={styles.resultSubtitle} numberOfLines={1}>
          {item.scientific_name}
        </Text>
        <View style={styles.resultTags}>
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
      <SafeAreaView style={styles.centerContainer} edges={['top']}>
        <ActivityIndicator size="large" color={colors.primary[600]} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchHeader}>
        <Text style={styles.title}>Search</Text>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.neutral[400]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or condition..."
            placeholderTextColor={colors.neutral[400]}
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <X size={18} color={colors.neutral[400]} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScroll}
      >
        {PROPERTIES.map((prop) => (
          <TouchableOpacity
            key={prop}
            style={[
              styles.filterChip,
              selectedProp === prop && styles.filterChipActive,
            ]}
            onPress={() =>
              setSelectedProp(selectedProp === prop ? null : prop)
            }
          >
            <Text
              style={[
                styles.filterText,
                selectedProp === prop && styles.filterTextActive,
              ]}
            >
              {prop}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {filtered.length} {filtered.length === 1 ? 'plant' : 'plants'} found
        </Text>
        {selectedProp && (
          <TouchableOpacity onPress={() => setSelectedProp(null)}>
            <Text style={styles.clearFilter}>Clear filter</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filtered}
        renderItem={renderPlant}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.resultsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Leaf size={48} color={colors.neutral[300]} />
            <Text style={styles.emptyTitle}>No plants found</Text>
            <Text style={styles.emptyText}>
              Try a different search term or filter.
            </Text>
          </View>
        }
      />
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
  },
  searchHeader: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxxl,
    color: colors.primary[800],
    marginBottom: spacing.md,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  searchInput: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
    paddingVertical: 0,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.neutral[100],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  filterChipActive: {
    backgroundColor: colors.primary[600],
    borderColor: colors.primary[600],
  },
  filterText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
  },
  filterTextActive: {
    color: colors.neutral[0],
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  resultsCount: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
  },
  clearFilter: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.primary[600],
  },
  resultsList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  resultCard: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  resultImage: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  resultContent: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  resultTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
  },
  resultSubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[400],
    fontStyle: 'italic',
    marginTop: 2,
  },
  resultTags: {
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[600],
    marginTop: spacing.md,
  },
  emptyText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[400],
    marginTop: spacing.xs,
  },
});
