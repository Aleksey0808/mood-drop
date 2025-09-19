import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput,
  FlatList,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height, width } = Dimensions.get('window');

const SettingsScreen = ({ navigation, route }) => {

  const handlePolicy = () => {
    Linking.openURL('https://yieldiqo.icu/colormood-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://assentry.click/mooddrop-terms');
  };

  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Settings</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={() => {
               handlePolicy()
            }} 
            style={styles.button}>
              <Image source={require('../../assets/settings/policy.png')} />
            </TouchableOpacity>
            {/* <TouchableOpacity 
            onPress={() => {
               handleTerms()
            }} 
            style={styles.button}>
              <Image source={require('../../assets/settings/terms.png')} />
            </TouchableOpacity> */}
          </View>
      </SafeAreaView>
    </ImageBackground>
  );
};


const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    // justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    color: '#EC851A',
    textAlign: 'center',
    fontWeight: 900,
    marginBottom: 20,
  },
  wrapperFeatures: {
    alignItems: 'center',
    marginBottom: 100,
  },
  titleFeatures: {
    fontSize: 14,
    color: '#1C1C1C',
    textAlign: 'center',
    fontWeight: 900,
    marginBottom: 10,
  },
  textFeatures: {
    fontSize: 12,
    color: '#1C1C1C',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 20,
  },
});

export default SettingsScreen;