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
  Linking,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height, width } = Dimensions.get('window');

const CongratulationsScreen = ({ navigation, route }) => {

  return (
    <ImageBackground
      source={require('../../assets/complited/background.png')}
      style={styles.backgroundImg}
    >
      <ScrollView style={{flex: 1}}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Congratulations!</Text>
         <Image style={styles.smiley} source={require('../../assets/complited/smiley.png')} />
         <Text style={styles.text}>
            You’ve completed all your activities for today.
            Enjoy the moment and keep shining
         </Text>
         <TouchableOpacity style={styles.button} onPress={() => {
            navigation.navigate('Home');
            }}>
            <Image source={require('../../assets/complited/button.png')} />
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
  text: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 900,
    marginBottom: 10,
    marginTop: 60,
  },
  smiley: {
    marginTop: 100,
  },
  button: {
    marginTop: 'auto',
    marginBottom: 40,
  },
});

export default CongratulationsScreen;