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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { flowCard } from '../data/smileyImage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { height, width } = Dimensions.get('window');

const FlowScreen = ({ navigation, route }) => {
  const [checkedIds, setCheckedIds] = useState([]); 

  useEffect(() => {
    const loadCheckedIds = async () => {
      try {
        const savedIds = await AsyncStorage.getItem('checkedIds');
        const lastResetDate = await AsyncStorage.getItem('lastResetDate');
        const today = new Date().toDateString();
        if (lastResetDate !== today) {
          setCheckedIds([]);
          await AsyncStorage.setItem('checkedIds', JSON.stringify([]));
          await AsyncStorage.setItem('lastResetDate', today);
        } else if (savedIds) {
          setCheckedIds(JSON.parse(savedIds));
        }
      } catch (error) {
        console.log('Error loading/resetting checkedIds:', error);
      }
    };
    loadCheckedIds();
    }, []);

  useEffect(() => {
      if (checkedIds.length === 5) {
          navigation.navigate('Congratulations')
          console.log('Congratulations!')
      }
      AsyncStorage.setItem('checkedIds', JSON.stringify(checkedIds))
    }, [checkedIds]);

  const handleCheckPress = (id) => {
    setCheckedIds((prevCheckedIds) => {
      if (prevCheckedIds.includes(id)) {
        return prevCheckedIds.filter((itemId) => itemId !== id);
      } else {
        return [...prevCheckedIds, id];
      }
    });
  }

  const renderCard = ( {item} ) => {
    const isChecked = checkedIds.includes(item.id);
    return (
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 10,}} key={item.id}>
        <View style={styles.checkWrapper}>
          <TouchableOpacity onPress={() => handleCheckPress(item.id)}>
            <Image 
              style={styles.check} 
              source={isChecked ? require('../../assets/flow/checkOn.png') : require('../../assets/flow/checkOff.png')}
              />
          </TouchableOpacity>
        </View>
        <Image source={item.image} />
      </View>
    );
    };

  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Daily Flow</Text>
        <View style={styles.wrapperContent}>
        <View style={styles.lineWrapper}>
          <Image style={styles.line1} source={require('../../assets/flow/line.png')} />
          <Image style={styles.line1} source={require('../../assets/flow/line.png')} />
          <Image style={styles.line1} source={require('../../assets/flow/line.png')} />
          <Image style={styles.line1} source={require('../../assets/flow/line.png')} />
        </View>
        <View style={styles.wrapper}>
          <FlatList 
            data={flowCard} 
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.flatListContent}
            nestedScrollEnabled={true}
            />
        </View>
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
    // padding: 20,
    // alignItems: 'center',
    // justifyContent: 'center',
    // flexDirection: 'row'
  },
  wrapperContent: {
    // flex: 1,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    gap: 20,
  },
  wrapper: {
    alignItems: 'flex-end',
    width: '100%',
  },
  title: {
    fontSize: 32,
    color: '#EC851A',
    textAlign: 'center',
    fontWeight: 900,
    // marginTop: -40,
    marginBottom: 20,
    // width: '100%'
  },
  flatListContent: {
    // flexGrow: 1,
    gap: 20,
    marginRight: 20,
    paddingBottom: 100,
  },
  lineWrapper: {
    position: 'absolute',
    // flex: 1,
    alignItems: 'center',
    // width: '100%',
    // zIndex: 999,
    marginLeft: 27,
    marginVertical: 20,
    gap: 45,
  },
  line1: {
     overflow: 'hidden',
    height: 100
  },  
  checkWrapper: {

  },
  check: {
    zIndex: 999,
    overflow: 'hidden'
  }
});

export default FlowScreen;

