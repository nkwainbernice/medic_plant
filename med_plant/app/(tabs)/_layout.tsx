import React from "react";
import { StyleSheet, View } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "#9AA39B",

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.tabBarLabel,

        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      {/* HOME */}

      <Tabs.Screen
        name="index"
        options={{
          title: "Home",

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* SCAN */}

      <Tabs.Screen
        name="scan"
        options={{
          title: "Scan",

          tabBarLabel: () => null,

          tabBarIcon: () => (
            <View style={styles.scanButton}>
              <View style={styles.scanButtonInner}>
                <Ionicons
                  name="scan"
                  size={28}
                  color="#FFFFFF"
                />
              </View>
            </View>
          ),
        }}
      />

      {/* HISTORY */}

      <Tabs.Screen
        name="history"
        options={{
          title: "History",

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="time-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* PROFILE */}

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",

    left: 15,
    right: 15,
    bottom: 15,

    height: 70,

    borderRadius: 25,

    backgroundColor: "#FFFFFF",

    borderTopWidth: 0,

    elevation: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,

    paddingTop: 5,
    paddingBottom: 5,
  },

  tabBarItem: {
    height: 65,
  },

  tabBarLabel: {
    fontSize: 11,
    fontWeight: "600",
  },

  /*
   * CENTRAL SCAN BUTTON
   */

  scanButton: {
    width: 70,
    height: 70,

    borderRadius: 35,

    backgroundColor: "#E8F5E9",

    justifyContent: "center",
    alignItems: "center",

    marginTop: -30,

    borderWidth: 5,
    borderColor: "#F7FBF7",

    elevation: 8,

    shadowColor: "#2E7D32",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  scanButtonInner: {
    width: 54,
    height: 54,

    borderRadius: 27,

    backgroundColor: "#2E7D32",

    justifyContent: "center",
    alignItems: "center",
  },
});