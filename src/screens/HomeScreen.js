import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { smileyImage } from '../data/smileyImage';
import { useThought } from '../context/ThoughtContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { thoughts, deleteThought } = useThought(); 
  const [smiley, setSmiley] = useState(null);
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [isEditMode, setIsEditMode] = useState(false); 

  const lastThought = thoughts[thoughts.length - 1];

  const updateDateTime = () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCurrentDateTime(`${formattedDate} ${formattedTime}`);
  };

  useEffect(() => {
    updateDateTime();
  }, []);

  const renderSmiley = (item) => {
    return (
      <View key={item.id}>
        <Image style={[styles.smileyImage, smiley?.id === item.id && styles.smileyImageActive]} source={item.image} />
      </View>
    );
  };

  const renderFeeling = (item) => {
    const handlePress = () => {
      if (isEditMode) {
        deleteThought(item.id); 
      }
    };

    return (
      <TouchableOpacity key={item.id} style={[styles.card, {backgroundColor: isEditMode ? '#e51d1d' : null}]} onPress={handlePress} disabled={!isEditMode}>
        <Text>{item.smiley?.image && <Image source={item.smiley.image} style={styles.cardImage} />}</Text>
        <Text style={styles.cardText}>{item.felleng?.title || 'No Title'}</Text>
      </TouchableOpacity>
    );
  };

  const handleMenuPress = () => {
    setIsEditMode(!isEditMode);
  };

  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Mood Tracker</Text>
        <View style={styles.wrapper}>
          <Text style={styles.titlSmiley}>How do you feel today?</Text>
          <View style={styles.wrapperSmiley}>
            {smileyImage.map(item => renderSmiley(item))}
          </View>
        </View>
        
        <TouchableOpacity onPress={() => navigation.navigate('AddSmiley')} style={styles.addButton}>
          <Image source={require('../../assets/home/add.png')} />
        </TouchableOpacity>
        <View style={styles.wrapperFeel}>
          <View style={styles.wrapperHeader}>
            <Image source={lastThought?.smiley?.image} />
            <View>
              <Text style={styles.titleFeel}>{lastThought?.smiley?.title || 'No Mood'}</Text>
              <Text style={styles.dateText}>Today, {currentDateTime}</Text>
            </View>
            <TouchableOpacity style={{padding: 10}} onPress={handleMenuPress}>
              <Image source={require('../../assets/home/menu.png')} />
            </TouchableOpacity>
          </View>
          <Text style={styles.textFeel}>{lastThought?.notes || 'No notes'}</Text>
          <ScrollView
            style={styles.containerFeel}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          >
            {thoughts.map(item => renderFeeling(item))}
          </ScrollView>
        </View>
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
  },
  title: {
    fontSize: 42,
    color: '#EC851A',
    fontWeight: 900,
    marginBottom: 20,
  },
  titlSmiley: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 900,
    marginBottom: 20,
  },
  addButton: {
    marginBottom: 10,
  },
  wrapperFeel: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    // marginTop: 'auto',
    backgroundColor: '#260061',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 80, 
  },
  wrapperHeader: {
    marginTop: -60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#fff',
    marginTop: 2,
  },  
  titleFeel: {
    color: '#fff',
    fontSize: 20,
  },
  textFeel: {
    color: '#fff',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'left',
    width: '100%',
  },
  dateText: {
    color: '#616161',
    fontSize: 16,
  },
  wrapperSmiley: {
    flexDirection: 'row',
    gap: 4,
  },
  containerFeel: {
    flexGrow: 0,
    maxHeight: '60%', 
  },
  contentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    zIndex: 999,
    marginTop: 10,
    paddingBottom: 40,
  },
  smileyImage: {
    height: 60,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#260061',
    borderRadius: 18,
    padding: 11,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 0,
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 30,
    padding: 10,
    marginVertical: 6,
    marginHorizontal: 4,
  },
  cardText: {
    fontSize: 18,
    color: '#fff',
  },
  cardImage: {
    width: 20,
    height: 20,
  },
});

export default HomeScreen;