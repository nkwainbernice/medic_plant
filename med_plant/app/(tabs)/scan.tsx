import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  CameraView,
  CameraType,
  useCameraPermissions,
} from "expo-camera";

import * as ImagePicker from "expo-image-picker";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function ScanScreen() {
  const cameraRef = useRef<CameraView | null>(null);

  const [facing, setFacing] =
    useState<CameraType>("back");

  const [permission, requestPermission] =
    useCameraPermissions();

  const [isCapturing, setIsCapturing] =
    useState(false);

  const [isGalleryLoading, setIsGalleryLoading] =
    useState(false);

  /* ==========================================
     CAMERA PERMISSION
  ========================================== */

  if (!permission) {
    return (
      <View style={styles.permissionContainer}>
        <ActivityIndicator
          size="large"
          color="#4CAF50"
        />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView
        style={styles.permissionContainer}
      >
        <View style={styles.permissionIcon}>
          <Ionicons
            name="camera-outline"
            size={42}
            color="#2E7D32"
          />
        </View>

        <Text style={styles.permissionTitle}>
          Camera Access Required
        </Text>

        <Text style={styles.permissionText}>
          Medic Plants needs access to your camera
          so you can photograph leaves for AI
          identification.
        </Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
          activeOpacity={0.85}
        >
          <Ionicons
            name="camera"
            size={20}
            color="#FFFFFF"
          />

          <Text style={styles.permissionButtonText}>
            Allow Camera
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  /* ==========================================
     TAKE PHOTO
  ========================================== */

  const takePhoto = async () => {
    if (!cameraRef.current || isCapturing) {
      return;
    }

    try {
      setIsCapturing(true);

      const photo =
        await cameraRef.current.takePictureAsync({
          quality: 0.85,
          skipProcessing: false,
        });

      if (!photo?.uri) {
        Alert.alert(
          "Camera Error",
          "We could not capture the image. Please try again."
        );

        return;
      }

      /*
       * Send the captured image to the
       * dedicated review screen.
       */

      router.push({
        pathname: "/scan/review",
        params: {
          image: photo.uri,
        },
      });
    } catch (error) {
      console.log(
        "Camera capture error:",
        error
      );

      Alert.alert(
        "Unable to Capture",
        "Something went wrong while taking the photo."
      );
    } finally {
      setIsCapturing(false);
    }
  };

  /* ==========================================
     OPEN GALLERY
  ========================================== */

  const openGallery = async () => {
    if (isGalleryLoading) {
      return;
    }

    try {
      setIsGalleryLoading(true);

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Photos Permission Required",
          "Please allow photo access so you can select a plant image."
        );

        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          allowsEditing: false,
          quality: 0.85,
        });

      if (result.canceled) {
        return;
      }

      const selectedImage =
        result.assets?.[0]?.uri;

      if (!selectedImage) {
        Alert.alert(
          "Image Error",
          "We could not access the selected image."
        );

        return;
      }

      /*
       * Send gallery image to the same
       * review screen as camera images.
       */

      router.push({
        pathname: "/scan/review",
        params: {
          image: selectedImage,
        },
      });
    } catch (error) {
      console.log(
        "Gallery error:",
        error
      );

      Alert.alert(
        "Unable to Select Image",
        "Something went wrong while selecting the image."
      );
    } finally {
      setIsGalleryLoading(false);
    }
  };

  /* ==========================================
     FLIP CAMERA
  ========================================== */

  const flipCamera = () => {
    setFacing((current) =>
      current === "back"
        ? "front"
        : "back"
    );
  };

  /* ==========================================
     CAMERA UI
  ========================================== */

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
      >
        {/* Dark overlay */}

        <View style={styles.overlay} />

        <SafeAreaView
          style={styles.safeArea}
        >
          {/* =================================
              HEADER
          ================================= */}

          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>
                Plant Scanner
              </Text>

              <Text style={styles.headerSubtitle}>
                AI-powered plant identification
              </Text>
            </View>

            <View style={styles.aiBadge}>
              <Ionicons
                name="sparkles"
                size={14}
                color="#FFFFFF"
              />

              <Text style={styles.aiBadgeText}>
                AI
              </Text>
            </View>
          </View>

          {/* =================================
              SCANNER AREA
          ================================= */}

          <View style={styles.scannerSection}>
            <Text style={styles.instructionTitle}>
              Capture a clear leaf
            </Text>

            <Text style={styles.instructionText}>
              Place the leaf inside the frame
              and make sure it is well lit.
            </Text>

            {/* Scanner frame */}

            <View style={styles.scannerFrame}>
              {/* Top left */}

              <View
                style={[
                  styles.corner,
                  styles.topLeft,
                ]}
              />

              {/* Top right */}

              <View
                style={[
                  styles.corner,
                  styles.topRight,
                ]}
              />

              {/* Bottom left */}

              <View
                style={[
                  styles.corner,
                  styles.bottomLeft,
                ]}
              />

              {/* Bottom right */}

              <View
                style={[
                  styles.corner,
                  styles.bottomRight,
                ]}
              />

              {/* Center guide */}

              <View style={styles.centerGuide}>
                <Ionicons
                  name="leaf-outline"
                  size={48}
                  color="rgba(255,255,255,0.45)"
                />
              </View>
            </View>

            <Text style={styles.frameHint}>
              Keep the leaf fully visible
            </Text>
          </View>

          {/* =================================
              BOTTOM CONTROLS
          ================================= */}

          <View style={styles.bottomSection}>
            {/* Gallery */}

            <TouchableOpacity
              style={styles.sideControl}
              onPress={openGallery}
              activeOpacity={0.8}
              disabled={isGalleryLoading}
            >
              <View style={styles.controlCircle}>
                {isGalleryLoading ? (
                  <ActivityIndicator
                    size="small"
                    color="#FFFFFF"
                  />
                ) : (
                  <Ionicons
                    name="images-outline"
                    size={23}
                    color="#FFFFFF"
                  />
                )}
              </View>

              <Text style={styles.controlText}>
                Photos
              </Text>
            </TouchableOpacity>

            {/* Capture */}

            <Pressable
              onPress={takePhoto}
              disabled={isCapturing}
              style={({ pressed }) => [
                styles.captureButton,
                pressed &&
                  styles.captureButtonPressed,
                isCapturing &&
                  styles.captureButtonDisabled,
              ]}
            >
              <View
                style={styles.captureInner}
              >
                {isCapturing ? (
                  <ActivityIndicator
                    size="small"
                    color="#2E7D32"
                  />
                ) : (
                  <Ionicons
                    name="camera"
                    size={30}
                    color="#2E7D32"
                  />
                )}
              </View>
            </Pressable>

            {/* Flip */}

            <TouchableOpacity
              style={styles.sideControl}
              onPress={flipCamera}
              activeOpacity={0.8}
            >
              <View style={styles.controlCircle}>
                <Ionicons
                  name="camera-reverse-outline"
                  size={23}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.controlText}>
                Flip
              </Text>
            </TouchableOpacity>
          </View>

          {/* =================================
              CAMERA TIP
          ================================= */}

          <View style={styles.tipContainer}>
            <Ionicons
              name="information-circle-outline"
              size={17}
              color="#D8E8DA"
            />

            <Text style={styles.tipText}>
              Natural lighting gives better
              recognition results.
            </Text>
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}

/* =====================================================
   STYLES
===================================================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101510",
  },

  camera: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      "rgba(0,0,0,0.32)",
  },

  safeArea: {
    flex: 1,
    justifyContent: "space-between",
  },

  /* =================================
     PERMISSION
  ================================= */

  permissionContainer: {
    flex: 1,
    backgroundColor: "#F6FBF7",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  permissionIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  permissionTitle: {
    color: "#17351C",
    fontSize: 23,
    fontWeight: "800",
    textAlign: "center",
  },

  permissionText: {
    color: "#68756B",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 10,
    maxWidth: 340,
  },

  permissionButton: {
    height: 54,
    minWidth: 190,
    paddingHorizontal: 25,
    borderRadius: 17,
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
  },

  permissionButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    marginLeft: 8,
  },

  /* =================================
     HEADER
  ================================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },

  headerSubtitle: {
    color: "#D9E5DA",
    fontSize: 11,
    marginTop: 3,
  },

  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor:
      "rgba(46,125,50,0.85)",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  aiBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    marginLeft: 5,
  },

  /* =================================
     SCANNER
  ================================= */

  scannerSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: 20,
  },

  instructionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    textAlign: "center",
  },

  instructionText: {
    color: "#D7DED8",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    maxWidth: 300,
    marginTop: 7,
    marginBottom: 24,
  },

  scannerFrame: {
    width: Math.min(
      width * 0.78,
      320
    ),
    height: Math.min(
      height * 0.46,
      410
    ),
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },

  centerGuide: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor:
      "rgba(255,255,255,0.22)",
    justifyContent: "center",
    alignItems: "center",
  },

  corner: {
    position: "absolute",
    width: 42,
    height: 42,
    borderColor: "#6EEA8A",
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 14,
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 14,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 14,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 14,
  },

  frameHint: {
    color: "#D9E5DA",
    fontSize: 11,
    marginTop: 16,
  },

  /* =================================
     BOTTOM CONTROLS
  ================================= */

  bottomSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 35,
    paddingBottom: 14,
  },

  sideControl: {
    width: 70,
    alignItems: "center",
    justifyContent: "center",
  },

  controlCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor:
      "rgba(0,0,0,0.45)",
    borderWidth: 1,
    borderColor:
      "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },

  controlText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 6,
  },

  captureButton: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor:
      "rgba(255,255,255,0.25)",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 35,
  },

  captureButtonPressed: {
    transform: [{ scale: 0.94 }],
  },

  captureButtonDisabled: {
    opacity: 0.65,
  },

  captureInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  /* =================================
     TIP
  ================================= */

  tipContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingBottom: 12,
  },

  tipText: {
    color: "#D8E2D9",
    fontSize: 10,
    marginLeft: 6,
    textAlign: "center",
  },
});
