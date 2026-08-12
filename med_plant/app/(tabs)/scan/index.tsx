import React, { useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  CameraView,
  CameraType,
  useCameraPermissions,
} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ScanScreen() {
  const cameraRef = useRef<CameraView>(null);

  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);

  // Open gallery
  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.85,
    });

    if (!result.canceled && result.assets.length > 0) {
      router.push({
        pathname: '/(tabs)/scan/review',
        params: {
          uri: result.assets[0].uri,
        },
      });
    }
  };

  // Take picture
  const takePhoto = async () => {
    if (!cameraRef.current || isTakingPhoto) {
      return;
    }

    try {
      setIsTakingPhoto(true);

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.85,
      });

      if (photo?.uri) {
        router.push({
          pathname: '/(tabs)/scan/review',
          params: {
            uri: photo.uri,
          },
        });
      }
    } catch (error) {
      Alert.alert(
        'Camera error',
        'We could not take the picture. Please try again.',
      );
    } finally {
      setIsTakingPhoto(false);
    }
  };

  // Permission loading
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  // Permission denied
  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionScreen}>
        <View style={styles.permissionIcon}>
          <Ionicons
            name="camera-outline"
            size={42}
            color="#2E7D32"
          />
        </View>

        <Text style={styles.permissionTitle}>
          Scan a plant
        </Text>

        <Text style={styles.permissionText}>
          Allow camera access to take a photo of a leaf or plant.
        </Text>

        <Pressable
          style={styles.primaryButton}
          onPress={requestPermission}
        >
          <Text style={styles.primaryButtonText}>
            Allow camera
          </Text>
        </Pressable>

        <Pressable
          style={styles.galleryButton}
          onPress={openGallery}
        >
          <Ionicons
            name="images-outline"
            size={20}
            color="#2E7D32"
          />

          <Text style={styles.galleryButtonText}>
            Choose from gallery
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
      />

      <SafeAreaView style={styles.overlay}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>
              PLANT SCANNER
            </Text>

            <Text style={styles.title}>
              Identify a plant
            </Text>
          </View>

          {/* Flip camera */}
          <Pressable
            style={styles.flipButton}
            onPress={() => {
              setFacing((current) =>
                current === 'back' ? 'front' : 'back',
              );
            }}
          >
            <Ionicons
              name="camera-reverse-outline"
              size={25}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

        {/* Camera frame */}
        <View style={styles.scanFrame}>

          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

          <View style={styles.scanHint}>
            <Ionicons
              name="leaf-outline"
              size={18}
              color="#FFFFFF"
            />

            <Text style={styles.scanHintText}>
              Place one leaf inside the frame
            </Text>
          </View>
        </View>

        {/* Bottom controls */}
        <View style={styles.bottomPanel}>

          <Text style={styles.tipTitle}>
            Better results
          </Text>

          <Text style={styles.tipText}>
            Use daylight and keep the leaf sharp and centered.
          </Text>

          <View style={styles.controls}>

            {/* Gallery */}
            <Pressable
              style={styles.sideControl}
              onPress={openGallery}
            >
              <View style={styles.sideIcon}>
                <Ionicons
                  name="images-outline"
                  size={23}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.sideLabel}>
                Gallery
              </Text>
            </Pressable>

            {/* Camera button */}
            <Pressable
              style={styles.captureOuter}
              onPress={takePhoto}
              disabled={isTakingPhoto}
            >
              <View style={styles.captureInner}>
                <Ionicons
                  name="scan-outline"
                  size={32}
                  color="#2E7D32"
                />
              </View>
            </Pressable>

            {/* Lighting information */}
            <View style={styles.sideControl}>
              <View style={styles.sideIcon}>
                <Ionicons
                  name="sunny-outline"
                  size={23}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.sideLabel}>
                Good light
              </Text>
            </View>

          </View>
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101510',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  eyebrow: {
    color: '#D9F2D8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 3,
  },

  flipButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  scanFrame: {
    width: '78%',
    aspectRatio: 0.82,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },

  corner: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderColor: '#FFFFFF',
    borderWidth: 3,
  },

  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 12,
  },

  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 12,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 12,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 12,
  },

  scanHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  scanHintText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  bottomPanel: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 16,
    backgroundColor: 'rgba(8,20,10,0.78)',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  tipTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  tipText: {
    color: '#D0D8D0',
    fontSize: 12,
    marginTop: 3,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },

  sideControl: {
    width: 72,
    alignItems: 'center',
    gap: 6,
  },

  sideIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sideLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },

  captureOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  captureInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  permissionScreen: {
    flex: 1,
    backgroundColor: '#F7FAF5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },

  permissionIcon: {
    width: 84,
    height: 84,
    borderRadius: 28,
    backgroundColor: '#E5F3E3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },

  permissionTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#172117',
  },

  permissionText: {
    color: '#687168',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 25,
  },

  primaryButton: {
    width: '100%',
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 17,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },

  galleryButton: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    padding: 15,
    marginTop: 10,
  },

  galleryButtonText: {
    color: '#2E7D32',
    fontWeight: '800',
  },
});