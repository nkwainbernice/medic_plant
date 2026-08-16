import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Leaf,
  Shield,
  AlertCircle,
  Heart,
  BookOpen,
  Camera,
  Sparkles,
  Mail,
} from 'lucide-react-native';
import { colors, spacing, radius, typography } from '@/lib/theme';

export default function AboutScreen() {
  const features = [
    {
      icon: Camera,
      title: 'AI-Powered Identification',
      desc: 'Snap a photo of any plant leaf and let our computer vision system identify the species instantly.',
    },
    {
      icon: BookOpen,
      title: 'Detailed Plant Knowledge',
      desc: 'Access scientific names, medicinal properties, preparation methods, and safety information for each plant.',
    },
    {
      icon: Heart,
      title: 'Save Your History',
      desc: 'Keep track of every plant you have identified so you can revisit the details anytime.',
    },
    {
      icon: Sparkles,
      title: 'Search & Filter',
      desc: 'Find plants by name, condition, or medicinal property with powerful search tools.',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <Leaf size={40} color={colors.primary[600]} />
          </View>
          <Text style={styles.appName}>MediPlant</Text>
          <Text style={styles.appTagline}>
            Your guide to the healing power of nature
          </Text>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>Version 1.0.0</Text>
          </View>
        </View>

        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>About This App</Text>
          <Text style={styles.aboutText}>
            MediPlant is an intelligent application that uses artificial
            intelligence and computer vision to identify plant species from
            images of their leaves. After recognizing the plant, the system
            provides detailed information including its scientific name, common
            name, medicinal properties, and the diseases it may help treat.
          </Text>
          <Text style={styles.aboutText}>
            Our database covers a curated selection of well-known medicinal
            plants from around the world, each with carefully researched
            information drawn from traditional medicine systems and modern
            scientific studies.
          </Text>
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <View key={idx} style={styles.featureCard}>
                <View style={styles.featureIconContainer}>
                  <Icon size={22} color={colors.primary[600]} />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDesc}>{feature.desc}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.disclaimerSection}>
          <View style={styles.disclaimerHeader}>
            <Shield size={20} color={colors.warning[600]} />
            <Text style={styles.disclaimerTitle}>Important Disclaimer</Text>
          </View>
          <Text style={styles.disclaimerText}>
            MediPlant is intended for educational and informational purposes
            only. It is not a substitute for professional medical advice,
            diagnosis, or treatment. Always seek the advice of a qualified
            healthcare provider before using any plant medicinally. Some plants
            can interact with medications, cause allergic reactions, or be
            harmful in certain conditions.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with care for plant enthusiasts and natural wellness seekers.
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
  heroSection: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  heroIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  appName: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xxxl,
    color: colors.primary[800],
  },
  appTagline: {
    fontFamily: typography.body,
    fontSize: typography.sizes.md,
    color: colors.neutral[500],
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  versionBadge: {
    marginTop: spacing.md,
    backgroundColor: colors.neutral[100],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  versionText: {
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.xs,
    color: colors.neutral[500],
  },
  aboutSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  aboutTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xl,
    color: colors.neutral[800],
    marginBottom: spacing.md,
  },
  aboutText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  featuresSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.xl,
    color: colors.neutral[800],
    marginBottom: spacing.md,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  featureIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  featureTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
  },
  featureDesc: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
    lineHeight: 22,
    marginTop: spacing.xs,
  },
  disclaimerSection: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.warning[50],
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  disclaimerTitle: {
    fontFamily: typography.heading,
    fontSize: typography.sizes.md,
    color: colors.warning[700],
  },
  disclaimerText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  footerText: {
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    color: colors.neutral[400],
    textAlign: 'center',
  },
});
