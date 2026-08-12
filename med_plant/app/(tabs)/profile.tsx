
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const settings = [
  {
    icon: "person-outline" as const,
    title: "Account",
    subtitle: "Personal information",
  },
  {
    icon: "notifications-outline" as const,
    title: "Notifications",
    subtitle: "Manage alerts",
  },
  {
    icon: "language-outline" as const,
    title: "Language",
    subtitle: "English",
  },
  {
    icon: "shield-checkmark-outline" as const,
    title: "Privacy",
    subtitle: "Your data and privacy",
  },
  {
    icon: "help-circle-outline" as const,
    title: "Help & support",
    subtitle: "Get assistance",
  },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>Profile</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={30}
              color="#2E7D32"
            />
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>Plant Explorer</Text>
            <Text style={styles.email}>
              explorer@medleaf.app
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#899289"
          />
        </View>

        <Text style={styles.sectionTitle}>
          Settings
        </Text>

        <View style={styles.settingsCard}>
          {settings.map((item, index) => (
            <Pressable
              key={item.title}
              style={[
                styles.settingRow,
                index !== settings.length - 1 &&
                  styles.settingBorder,
              ]}
            >
              <View style={styles.settingIcon}>
                <Ionicons
                  name={item.icon}
                  size={20}
                  color="#2E7D32"
                />
              </View>

              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>
                  {item.title}
                </Text>

                <Text style={styles.settingSubtitle}>
                  {item.subtitle}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#A0A8A0"
              />
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.logoutButton}>
          <Ionicons
            name="log-out-outline"
            size={20}
            color="#C62828"
          />

          <Text style={styles.logoutText}>
            Log out
          </Text>
        </Pressable>

        <Text style={styles.version}>
          MedLeaf • Version 1.0
        </Text>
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
    padding: 24,
    paddingBottom: 35,
  },

  title: {
    fontSize: 29,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6EBE4",
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
  },

  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 16,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 4,
  },

  email: {
    fontSize: 12,
    color: "#7A857A",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172018",
    marginTop: 30,
    marginBottom: 12,
  },

  settingsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E6EBE4",
    overflow: "hidden",
  },

  settingRow: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  settingBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#EDF0EB",
  },

  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#EAF4E9",
    alignItems: "center",
    justifyContent: "center",
  },

  settingInfo: {
    flex: 1,
    marginLeft: 12,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#172018",
    marginBottom: 3,
  },

  settingSubtitle: {
    fontSize: 11,
    color: "#899289",
  },

  logoutButton: {
    height: 54,
    borderRadius: 17,
    backgroundColor: "#FFF5F5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 22,
  },

  logoutText: {
    color: "#C62828",
    fontSize: 14,
    fontWeight: "700",
  },

  version: {
    textAlign: "center",
    color: "#A0A8A0",
    fontSize: 11,
    marginTop: 24,
  },
});

