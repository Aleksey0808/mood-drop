import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { feelingImage } from '../data/smileyImage'
import Header from '../components/Header';
import { useThought } from '../context/ThoughtContext'

const { width } = Dimensions.get('window');

const AddNotesScreen = ({ route, navigation }) => {
  const { addThought } = useThought()
  const [notes, setNotes] = useState('');
 
  const date = { notes: notes, ...route.params.date }
  
  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header 
        progressLine={1}
        screen={3}
        navigation={navigation} 
        />
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Add more details</Text>
        <Text style={styles.titleInput}>Quick Note</Text>
        <TextInput
          style={styles.input} 
          placeholder="Add your note..." 
          value={notes} 
          onChangeText={setNotes} 
          keyboardType="default"
          placeholderTextColor="#9E9E9E"
          multiline={true} 
          textAlignVertical="top" 
          textAlign="left"
        />
        <TouchableOpacity onPress={() => {
          if (notes) {
          navigation.navigate('Home');
          addThought(date)
          }
        }} style={styles.nextButton}>
            <Image source={require('../../assets/feeling/save.png')} />
        </TouchableOpacity>
      </SafeAreaView>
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
  titleInput: {
    fontSize: 20,
    textAlign: 'left',
    width: '100%',
    color: '#fff',
    fontWeight: 500,
    // marginTop: 80,
    marginBottom: 20,
  },
  wrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 20,
  },
  input: {
    padding: 10,
    height: 120,
    width: '100%',
    color: '#fff',
    fontSize: 16,
    backgroundColor: '#260061',
    borderRadius: 10,
  },
});

export default AddNotesScreen;