
import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { navigationRef, replace } from './navigationRef';
import { ThoughtProvider } from "./src/context/ThoughtContext"; 
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AddSmileyScreen from "./src/screens/AddSmileyScreen";
import AddFeelingScreen from "./src/screens/AddFeelingScreen";
import AddNotesScreen from "./src/screens/AddNotesScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import FlowScreen from "./src/screens/FlowScreen";
import CongratulationsScreen from "./src/screens/CongratulationsScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/mood.png");
const add = require("./assets/tab/daily.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconTintColor = focused ? "#FFBB00" : "#FFFFFF";

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "Flow") {
            icon = add;
          } else if (route.name === "Settings") {
            icon = settings;
          }
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconTintColor }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarActiveTintColor: '#FCA111',  
        tabBarInactiveTintColor: '#FFFFFF', 
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarLabel: 'Mood' }} />
      <Tab.Screen name="Flow" component={FlowScreen} options={{ headerShown: false, tabBarLabel: 'Daily Flow' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarLabel: 'Settings' }} />
    </Tab.Navigator>
  );
};

export default function App() {

useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <ThoughtProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />  
          <Stack.Screen name="AddSmiley" component={AddSmileyScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AddFeeling" component={AddFeelingScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AddNotes" component={AddNotesScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Congratulations" component={CongratulationsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThoughtProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#451f7e", 
    position: "absolute",
    bottom: 0,
    height: 80,
    // borderTopRightRadius: 24,
    // borderTopLeftRadius: 24,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    color: "#fff",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
