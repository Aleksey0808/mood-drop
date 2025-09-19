import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { smileyImage } from '../data/smileyImage'
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const AddSmileyScreen = ({ navigation }) => {
  const [smiley, setSmiley] = useState(null)

  const renderSmiley = (item) => {
    return(
      <TouchableOpacity 
        key={item.id}
        // style={}
        onPress={() => {
          setSmiley(item)
        }}>
        <Image style={[styles.smileyImage, smiley?.id === item.id && styles.smileyImageActive]} source={item.image} />
      </TouchableOpacity>
    )
  }
  
  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header 
        progressLine={0.3}
        screen={1}
        navigation={navigation} 
        />
        <ScrollView style={{flex: 1}}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>How do you feel today?</Text>
        <View style={styles.wrapper}>
          <View style={styles.wrapperSmiley}>
            {smileyImage.map(item => renderSmiley(item))}
          </View>
           <Image source={require('../../assets/thought/board.png')} />
        </View>
        <View style={styles.wrapperFlash}>
          {smiley &&
            <Image style={styles.flash} source={require('../../assets/thought/flash.png')} />
          }
            <Image style={styles.setImage} source={smiley?.image} />
        </View>
        <TouchableOpacity onPress={() => {
          if (smiley) {
          navigation.navigate('AddFeeling', { smiley: smiley })
          }
        }} style={styles.nextButton}>
            <Image source={require('../../assets/thought/next.png')} />
        </TouchableOpacity>
      </SafeAreaView>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 900,
    // marginTop: 80,
    marginBottom: 20,
  },
  wrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapperSmiley: {
    flexDirection: 'row',
    gap:  8,
    position: 'absolute',
    top: 180,
    zIndex: 999,
  },
  smileyImage: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smileyImageActive: {
    zIndex: 999,
    borderWidth: 1,
    borderRadius: 100,
    borderColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
    // height: 40,
    // width: 40,
  },
  wrapperFlash: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  flash: {
    position: 'absolute'
  },
  setImage: {
    height: 150,
    width: 140,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 20,
  },
});

export default AddSmileyScreen;