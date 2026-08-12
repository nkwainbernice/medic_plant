import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  imageUri?: string;
};

export default function AnalysisAnimation({
  imageUri,
}: Props) {
  const scanPosition = useRef(
    new Animated.Value(0),
  ).current;

  const pulse = useRef(
    new Animated.Value(1),
  ).current;

  const rotate = useRef(
    new Animated.Value(0),
  ).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(scanPosition, {
        toValue: 1,
        duration: 1800,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.04,
          duration: 700,
          useNativeDriver: true,
        }),

        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 2200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, [pulse, rotate, scanPosition]);

  const translateY = scanPosition.interpolate({
    inputRange: [0, 1],
    outputRange: [-135, 135],
  });

  const rotation = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>

      <Animated.View
        style={[
          styles.imageContainer,
          {
            transform: [{ scale: pulse }],
          },
        ]}
      >
        {imageUri && (
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
          />
        )}

        <Animated.View
          style={[
            styles.scanLine,
            {
              transform: [
                {
                  translateY,
                },
              ],
            },
          ]}
        />

        <View style={styles.overlay} />
      </Animated.View>

      <Animated.View
        style={[
          styles.loadingIcon,
          {
            transform: [
              {
                rotate: rotation,
              },
            ],
          },
        ]}
      >
        <Ionicons
          name="sync-outline"
          size={25}
          color="#2E7D32"
        />
      </Animated.View>

      <Text style={styles.title}>
        Analyzing your plant
      </Text>

      <Text style={styles.subtitle}>
        Comparing leaf features and identifying
        the closest plant species...
      </Text>

      <View style={styles.steps}>

        <AnalysisStep
          text="Reading leaf features"
          active
        />

        <AnalysisStep
          text="Identifying species"
        />

        <AnalysisStep
          text="Preparing plant information"
        />

      </View>

    </View>
  );
}

function AnalysisStep({
  text,
  active = false,
}: {
  text: string;
  active?: boolean;
}) {
  return (
    <View style={styles.step}>

      <Ionicons
        name={
          active
            ? 'scan-circle-outline'
            : 'ellipse-outline'
        }
        size={18}
        color={active ? '#2E7D32' : '#A9B1A8'}
      />

      <Text
        style={[
          styles.stepText,
          active && styles.activeStep,
        ]}
      >
        {text}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAF5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  imageContainer: {
    width: 250,
    height: 300,
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: '#DDE7DA',
    position: 'relative',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#65B867',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderColor: 'rgba(46,125,50,0.35)',
    borderRadius: 26,
  },

  loadingIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#E6F2E4',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#172117',
    marginTop: 17,
    textAlign: 'center',
  },

  subtitle: {
    color: '#687168',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 7,
    maxWidth: 330,
  },

  steps: {
    width: '100%',
    maxWidth: 330,
    marginTop: 25,
    gap: 13,
  },

  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  stepText: {
    color: '#A0A8A0',
    fontSize: 13,
    fontWeight: '700',
  },

  activeStep: {
    color: '#2E7D32',
  },
});