import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {

  return (
      <ImageBackground
          source={require('../../assets/welcome/background.png')}
          style={styles.backgroundImg}
        >
      <ScrollView style={{flex: 1}}>
      <SafeAreaView style={styles.container}>
          <Image style={styles.image} source={require('../../assets/welcome/image.png')} />
          <Text style={styles.text}>
            Understand your emotions in just a few taps. {'\n'} 
            Track how you feel, write a short note, and notice what’s affecting your mood {'\n'}  — sleep, food, stress, or joy. {'\n'} 
            Over time, you’ll start seeing patterns: what lifts you up and what brings you down. {'\n'} 
            This isn’t just about mood — it’s about knowing yourself better. {'\n'} 
            Simple, quick, and built to help you grow, one day at a time. {'\n'} 
            Let’s begin your self-care journey today.
          </Text>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            navigation.navigate('Home');
           }}>
            <Image source={require('../../assets/welcome/start.png')} />
          </TouchableOpacity>
      </SafeAreaView>
      </ScrollView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end', 
    alignItems: 'center',
    padding: 20,
  },
  text: { 
    fontSize: 18, 
    color: '#fff', 
    textAlign: 'center', 
    marginBottom: 20,
    fontWeight: 400,
    paddingHorizontal: 40,
  },
  image: {
    marginTop: 40,
    marginBottom: 40,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 20,
  },
});

export default WelcomeScreen;