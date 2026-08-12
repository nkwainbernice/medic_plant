
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignupScreen() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#172018"
            />
          </Pressable>

          <View style={styles.header}>
            <View style={styles.logo}>
              <Ionicons
                name="leaf"
                size={28}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.title}>
              Create your account
            </Text>

            <Text style={styles.subtitle}>
              Start discovering the plants around you.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Full name</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={20}
                color="#7A857A"
              />

              <TextInput
                placeholder="Your name"
                placeholderTextColor="#9AA39A"
                style={styles.input}
              />
            </View>

            <Text style={styles.label}>Email</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#7A857A"
              />

              <TextInput
                placeholder="you@example.com"
                placeholderTextColor="#9AA39A"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#7A857A"
              />

              <TextInput
                placeholder="Create a password"
                placeholderTextColor="#9AA39A"
                secureTextEntry={!showPassword}
                style={styles.input}
              />

              <Pressable
                onPress={() =>
                  setShowPassword((value) => !value)
                }
              >
                <Ionicons
                  name={
                    showPassword
                      ? "eye-outline"
                      : "eye-off-outline"
                  }
                  size={20}
                  color="#7A857A"
                />
              </Pressable>
            </View>

            <Pressable
              style={styles.primaryButton}
              onPress={() => router.replace("/(tabs)")}
            >
              <Text style={styles.primaryButtonText}>
                Create account
              </Text>

              <Ionicons
                name="arrow-forward"
                size={19}
                color="#FFFFFF"
              />
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.divider} />
            </View>

            <Pressable style={styles.googleButton}>
              <Ionicons
                name="logo-google"
                size={20}
                color="#172018"
              />

              <Text style={styles.googleText}>
                Continue with Google
              </Text>
            </Pressable>

            <View style={styles.loginRow}>
              <Text style={styles.accountText}>
                Already have an account?
              </Text>

              <Pressable
                onPress={() => router.replace("/(auth)/login")}
              >
                <Text style={styles.loginText}>
                  Log in
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 26,
    paddingBottom: 30,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },

  header: {
    marginBottom: 32,
  },

  logo: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  title: {
    fontSize: 31,
    lineHeight: 38,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#6B746A",
  },

  form: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#344034",
    marginBottom: 8,
    marginTop: 16,
  },

  inputContainer: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8E0",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#172018",
    marginLeft: 12,
  },

  primaryButton: {
    height: 56,
    borderRadius: 17,
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 28,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E1E6DF",
  },

  dividerText: {
    color: "#899289",
    marginHorizontal: 14,
    fontSize: 14,
  },

  googleButton: {
    height: 56,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8E0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  googleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#172018",
  },

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 26,
  },

  accountText: {
    color: "#6B746A",
    fontSize: 14,
  },

  loginText: {
    color: "#2E7D32",
    fontSize: 14,
    fontWeight: "800",
    marginLeft: 5,
  },
});
