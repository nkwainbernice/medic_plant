import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <LinearGradient
        colors={["#4CAF50", "#2E7D32"]}
        style={styles.header}
      >
        <View style={styles.logoContainer}>
          <Ionicons name="leaf" size={45} color="#2E7D32" />
        </View>

        <Text style={styles.headerTitle}>Welcome Back</Text>

        <Text style={styles.headerSubtitle}>
          Sign in to continue exploring medicinal plants.
        </Text>
      </LinearGradient>

      {/* Form */}
      <View style={styles.form}>
        {/* Email */}
        <Text style={styles.label}>Email</Text>

        <View style={styles.inputContainer}>
          <Ionicons
            name="mail-outline"
            size={22}
            color="#2E7D32"
          />

          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>

        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={22}
            color="#2E7D32"
          />

          <TextInput
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry={secureText}
            autoCapitalize="none"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={() => setSecureText(!secureText)}
          >
            <Ionicons
              name={
                secureText
                  ? "eye-off-outline"
                  : "eye-outline"
              }
              size={22}
              color="#2E7D32"
            />
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotContainer}>
          <Text style={styles.forgotText}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.replace("/(tabs)")}
        >
          <LinearGradient
            colors={["#43A047", "#2E7D32"]}
            style={styles.loginButton}
          >
            <Text style={styles.loginText}>Login</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sign Up */}
        <View style={styles.signupRow}>
          <Text style={styles.signupText}>
            Don't have an account?
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/(auth)/signup")}
          >
            <Text style={styles.signupLink}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F6FFF7",
  },

  header: {
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    paddingHorizontal: 30,
  },

  logoContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    color: "#E8F5E9",
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
  },

  form: {
    flex: 1,
    padding: 25,
    marginTop: 15,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1B5E20",
    marginBottom: 8,
    marginTop: 10,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#C8E6C9",
    marginBottom: 10,
  },

  input: {
    flex: 1,
    paddingVertical: 15,
    marginLeft: 10,
    fontSize: 16,
  },

  forgotContainer: {
    alignItems: "flex-end",
    marginVertical: 10,
  },

  forgotText: {
    color: "#2E7D32",
    fontWeight: "600",
  },

  loginButton: {
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 15,
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  signupText: {
    color: "#555",
  },

  signupLink: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});