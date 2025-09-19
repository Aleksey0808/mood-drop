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
import { feelingImage } from '../data/smileyImage'
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const AddSmileyScreen = ({ route, navigation }) => {
  const [smiley, setSmiley] = useState(null)

  const date = {felleng: smiley, ...route.params}

  const renderSmiley = (item) => {
    return(
      <TouchableOpacity 
        key={item.id}
        style={[styles.card, smiley?.id === item.id && styles.cardActive]}
        onPress={() => {
          setSmiley(item)
        }}>
          <Text>{item.image}</Text>
          <Text style={[styles.cardText, smiley?.id === item.id && styles.cardTextActive]}>{item.title}</Text>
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
        progressLine={0.7}
        screen={2}
        navigation={navigation} 
        />
        <ScrollView style={{flex: 1}}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>What is the reason what makes  you feel that way?</Text>
        <View style={styles.wrapper}>
          <View style={styles.wrapperSmiley}>
            {feelingImage.map(item => renderSmiley(item))}
          </View>
        </View>
        <TouchableOpacity onPress={() => {
          if (smiley) {
          navigation.navigate('AddNotes', { date })
          }
        }
        } style={styles.nextButton}>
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 30,
    padding: 10,
    marginVertical: 6,
    marginHorizontal: 4,
  },
  cardActive: {
    backgroundColor: '#fff'
  },
  cardText: {
    fontSize: 18,
    color: '#fff',
  },
  cardTextActive: {
    color: '#000'
  },
  wrapperSmiley: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap:  8,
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
  nextButton: {
    marginTop: 'auto',
    marginBottom: 20,
  },
});

export default AddSmileyScreen;