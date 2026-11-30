import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

const COLORS = {
  background: '#101310',
  card: '#1B201B',
  primary: '#C6FF4D',
  white: '#FFFFFF',
  muted: '#92998F',
  border: '#30372E',
};

export default function FoodScanner() {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to select image.');
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>
          FIT<Text style={{ color: COLORS.primary }}>ZY.</Text>
        </Text>

        <Text style={styles.eyebrow}>SMART NUTRITION</Text>

        <Text style={styles.heading}>AI Food Scanner</Text>

        <Text style={styles.description}>
          Take a picture or select a food photo to begin analysing
          its nutritional value.
        </Text>

        <Pressable style={styles.uploadCard} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.preview} />
          ) : (
            <>
              <Text style={styles.cameraIcon}>📸</Text>
              <Text style={styles.uploadTitle}>Upload food image</Text>
              <Text style={styles.uploadSubtitle}>
                Choose a picture from your gallery
              </Text>
            </>
          )}
        </Pressable>

        <Pressable style={styles.button} onPress={pickImage}>
          <Text style={styles.buttonText}>
            {image ? 'CHANGE PHOTO' : '+ SELECT FOOD PHOTO'}
          </Text>
        </Pressable>

        {image && (
          <Text style={styles.selectedText}>
            Image selected successfully!
          </Text>
        )}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>What FITZY will analyse</Text>
          <Text style={styles.infoItem}>✦ Food identification</Text>
          <Text style={styles.infoItem}>✦ Estimated portion size</Text>
          <Text style={styles.infoItem}>✦ Calories and nutrients</Text>
          <Text style={styles.infoItem}>✦ Protein, carbs and fats</Text>
        </View>

        <Text style={styles.disclaimer}>
          Nutrition estimates are approximate and may require manual correction.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: 22,
    paddingBottom: 40,
  },
  logo: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 35,
  },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
  heading: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '900',
    marginTop: 10,
  },
  description: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 28,
  },
  uploadCard: {
    minHeight: 230,
    backgroundColor: COLORS.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  cameraIcon: {
    fontSize: 48,
    marginBottom: 15,
  },
  uploadTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
  uploadSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 8,
  },
  preview: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: COLORS.background,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 1,
  },
  selectedText: {
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 12,
    fontSize: 12,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    marginTop: 30,
  },
  infoTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16,
  },
  infoItem: {
    color: COLORS.muted,
    fontSize: 13,
    marginBottom: 12,
  },
  disclaimer: {
    color: COLORS.muted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 22,
    lineHeight: 16,
  },
});
