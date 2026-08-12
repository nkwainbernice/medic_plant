
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const recentPlants = [
  {
    id: "1",
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis",
    confidence: "94%",
    image: require("../../assets/images/splash-background.jpg"),
  },
  {
    id: "2",
    name: "Neem",
    scientificName: "Azadirachta indica",
    confidence: "91%",
    image: require("../../assets/images/splash-background.jpg"),
  },
];

const popularPlants = [
  {
    id: "1",
    name: "Aloe Vera",
    image: require("../../assets/images/splash-background.jpg"),
  },
  {
    id: "2",
    name: "Neem",
    image: require("../../assets/images/splash-background.jpg"),
  },
  {
    id: "3",
    name: "Mint",
    image: require("../../assets/images/splash-background.jpg"),
  },
];

export default function HomeScreen() {
  const openScanner = () => {
    router.push("/(tabs)/scan");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>

            <Text style={styles.heading}>
              Discover the plants{"\n"}around you.
            </Text>
          </View>

          <Pressable style={styles.notificationButton}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#172018"
            />

            <View style={styles.notificationDot} />
          </Pressable>
        </View>

        {/* SEARCH */}
        <Pressable style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#7B857B"
          />

          <Text style={styles.searchPlaceholder}>
            Search plants, herbs or species
          </Text>

          <Ionicons
            name="options-outline"
            size={20}
            color="#7B857B"
          />
        </Pressable>

        {/* SCAN CARD */}
        <Pressable
          style={({ pressed }) => [
            styles.scanCard,
            pressed && styles.cardPressed,
          ]}
          onPress={openScanner}
        >
          <Image
            source={require("../../assets/images/splash-background.jpg")}
            style={styles.scanImage}
          />

          <View style={styles.scanOverlay} />

          <View style={styles.scanContent}>
            <View style={styles.scanBadge}>
              <Ionicons
                name="sparkles"
                size={15}
                color="#FFFFFF"
              />

              <Text style={styles.scanBadgeText}>
                AI PLANT IDENTIFICATION
              </Text>
            </View>

            <Text style={styles.scanTitle}>
              What plant is this?
            </Text>

            <Text style={styles.scanDescription}>
              Take a photo of a leaf and let MedLeaf
              identify it for you.
            </Text>

            <View style={styles.scanButton}>
              <Ionicons
                name="camera-outline"
                size={20}
                color="#FFFFFF"
              />

              <Text style={styles.scanButtonText}>
                Scan a plant
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color="#FFFFFF"
              />
            </View>
          </View>
        </Pressable>

        {/* RECENT */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Recent discoveries
          </Text>

          <Pressable
            onPress={() => router.push("/(tabs)/history")}
          >
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        {recentPlants.map((plant) => (
          <Pressable
            key={plant.id}
            style={({ pressed }) => [
              styles.recentCard,
              pressed && styles.cardPressed,
            ]}
          >
            <Image
              source={plant.image}
              style={styles.recentImage}
            />

            <View style={styles.recentInfo}>
              <Text style={styles.plantName}>
                {plant.name}
              </Text>

              <Text style={styles.scientificName}>
                {plant.scientificName}
              </Text>

              <View style={styles.confidenceRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={16}
                  color="#2E7D32"
                />

                <Text style={styles.confidenceText}>
                  {plant.confidence} match
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#9AA39A"
            />
          </Pressable>
        ))}

        {/* DISCOVER */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Discover medicinal plants
          </Text>

          <Pressable>
            <Text style={styles.seeAll}>Explore</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.plantList}
        >
          {popularPlants.map((plant) => (
            <Pressable
              key={plant.id}
              style={({ pressed }) => [
                styles.plantCard,
                pressed && styles.cardPressed,
              ]}
            >
              <Image
                source={plant.image}
                style={styles.plantCardImage}
              />

              <View style={styles.plantCardContent}>
                <Text style={styles.plantCardName}>
                  {plant.name}
                </Text>

                <Text style={styles.learnMore}>
                  Learn more
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        {/* INFO */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#2E7D32"
            />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Better photos, better results
            </Text>

            <Text style={styles.infoText}>
              Use natural light and capture one clear
              leaf for the best identification.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  greeting: {
    fontSize: 14,
    color: "#6B746A",
    fontWeight: "600",
    marginBottom: 7,
  },

  heading: {
    fontSize: 28,
    lineHeight: 34,
    color: "#172018",
    fontWeight: "800",
  },

  notificationButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  notificationDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#E53935",
    position: "absolute",
    right: 12,
    top: 10,
  },

  searchBar: {
    height: 54,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5EAE3",
  },

  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: "#8A9389",
    marginLeft: 11,
  },

  scanCard: {
    height: 285,
    borderRadius: 25,
    overflow: "hidden",
    marginBottom: 30,
  },

  scanImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  scanOverlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(8, 30, 13, 0.62)",
  },

  scanContent: {
    flex: 1,
    padding: 22,
    justifyContent: "flex-end",
  },

  scanBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 12,
    gap: 6,
  },

  scanBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  scanTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 8,
  },

  scanDescription: {
    color: "#E6EEE6",
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 310,
    marginBottom: 18,
  },

  scanButton: {
    alignSelf: "flex-start",
    height: 46,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  scanButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#172018",
  },

  seeAll: {
    color: "#2E7D32",
    fontSize: 13,
    fontWeight: "700",
  },

  recentCard: {
    backgroundColor: "#FFFFFF",
    minHeight: 82,
    borderRadius: 18,
    marginBottom: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E7ECE5",
  },

  recentImage: {
    width: 62,
    height: 62,
    borderRadius: 13,
  },

  recentInfo: {
    flex: 1,
    marginLeft: 13,
  },

  plantName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 3,
  },

  scientificName: {
    fontSize: 12,
    fontStyle: "italic",
    color: "#7A857A",
    marginBottom: 7,
  },

  confidenceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  confidenceText: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "700",
  },

  plantList: {
    paddingRight: 10,
    paddingBottom: 5,
  },

  plantCard: {
    width: 150,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#E7ECE5",
  },

  plantCardImage: {
    width: "100%",
    height: 125,
  },

  plantCardContent: {
    padding: 12,
  },

  plantCardName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 4,
  },

  learnMore: {
    fontSize: 11,
    color: "#6B746A",
  },

  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EAF4E9",
    borderRadius: 20,
    padding: 16,
    marginTop: 24,
  },

  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  infoContent: {
    flex: 1,
    marginLeft: 12,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#234025",
    marginBottom: 4,
  },

  infoText: {
    fontSize: 12,
    lineHeight: 18,
    color: "#5C6D5D",
  },

  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
});

