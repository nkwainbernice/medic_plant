import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Heart, Trash2, Calendar, Camera } from 'lucide-react-native';
import { supabase, type Identification, type Plant } from '@/lib/supabase';
import { colors, spacing, radius, typography } from '@/lib/theme';

type IdentificationWithPlant = Identification & { plant: Plant | null };

export default function SavedScreen() {
  const [identifications, setIdentifications] = useState<IdentificationWithPlant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchIdentifications = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('identifications')
        .select(`
          *,
          plant:plants(*)
        `)
        .order('identified_at', { ascending: false });

      if (error) throw error;
      setIdentifications((data as IdentificationWithPlant[]) || []);
    } catch (err) {
      setIdentifications([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchIdentifications();
  }, [fetchIdentifications]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchIdentifications();
  }, [fetchIdentifications]);

  const handleDelete = (id: string) => {
    Alert.alert(
      'Remove from History',
      'Are you sure you want to remove this identification from your history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await supabase.from('identifications').delete().eq('id', id);
            fetchIdentifications();
          },
        },
      ]
    );
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderItem = ({ item }: { item: IdentificationWithPlant }) => (
    <TouchableOpacity
      style={styles.historyCard}
      activeOpacity={0.85}
      onPress={() => item.plant && router.push(`/plant/${item.plant.id}`)}
    >
      <Image source={{ uri: item.image_uri }} style={styles.historyImage} />
      <View style={styles.historyContent}>
        {item.plant ? (
          <>
            <Text style={styles.historyTitle} numberOfLines={1}>
              {item.plant.common_name}
            </Text>
            <Text style={styles.historySubtitle} numberOfLines={1}>
              {item.plant.scientific_name}
            </Text>
          </>
        ) : (
          <Text style={styles.historyTitle}>Unknown plant</Text>
        )}
        <View style={styles.historyMeta}>
          <View style={styles.confidenceBadge}>
            <Text style={styles.confidenceText}>
              {Math.round(item.confidence)}% match
            </Text>
          </View>
          <View style={styles.dateRow}>
            <Calendar size={12} color={colors.neutral[400]} />
            <Text style={styles.dateText}>{formatDate(item.identified_at)}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Trash2 size={18} color={colors.neutral[400]} />
      </TouchableOpacity>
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
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.subtitle}>
          Your plant identification history
        </Text>
      </View>

      <FlatList
        data={identifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Heart size={40} color={colors.neutral[300]} />
            </View>
            <Text style={styles.emptyTitle}>No identifications yet</Text>
            <Text style={styles.emptyText}>
              Plants you identify will appear here so you can revisit them
              anytime.
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push('/(tabs)/identify')}
            >
              <Camera size={18} color={colors.neutral[0]} />
              <Text style={styles.emptyButtonText}>Identify a Plant</Text>
            </TouchableOpacity>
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxxl,
    color: colors.primary[800],
  },
  subtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[500],
    marginTop: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  historyCard: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  historyImage: {
    width: 90,
    height: '100%',
    resizeMode: 'cover',
    minHeight: 110,
  },
  historyContent: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  historyTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
  },
  historySubtitle: {
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[400],
    fontStyle: 'italic',
    marginTop: 2,
  },
  historyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  confidenceBadge: {
    backgroundColor: colors.success[50],
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  confidenceText: {
    fontFamily: typography.bodyMedium,
    fontSize: 10,
    color: colors.success[700],
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontFamily: typography.body,
    fontSize: 10,
    color: colors.neutral[400],
  },
  deleteButton: {
    padding: spacing.md,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
    paddingHorizontal: spacing.xl,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.lg,
    color: colors.neutral[600],
  },
  emptyText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[400],
    textAlign: 'center',
    marginTop: spacing.xs,
    lineHeight: 22,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary[600],
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.xl,
  },
  emptyButtonText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.neutral[0],
  },
});
