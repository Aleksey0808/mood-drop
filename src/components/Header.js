import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import * as Progress from 'react-native-progress';

const Header = ({ progressLine, screen, navigation }) => {
  const [progress, setProgress] = useState(progressLine);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => {
          navigation.goBack()
      }
      } style={styles.backButton}>
          <Image source={require('../../assets/header/back.png')} style={styles.backImage} />
      </TouchableOpacity>
      <View style={styles.progressContainer}>
        <Progress.Bar
          progress={progress} 
          width={200} 
          height={12}
          color="#81B44F" 
          unfilledColor="#fff" 
          borderWidth={0} 
          borderColor='#f51baa'
          borderRadius={30} 
          animated={true} 
        />
      </View>
      <Text style={styles.textScreen}>{screen}/3</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 80,
    zIndex: 999,
    width: '100%'
  },
  backButton: {
    // position: 'absolute',
    // left: 10,
    // padding: 5,
  },
  backImage: {
    resizeMode: 'contain',
  },
  progressContainer: {
    alignItems: 'center',
  },
  textScreen: {
    color: '#fff',
    fontSize: 18,
  }
});

export default Header;
