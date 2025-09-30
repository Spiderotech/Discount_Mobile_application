import 'react-native-gesture-handler'; // Ensure this is at the top
import React, { useEffect, useState, useContext } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeIcon, UserIcon, Squares2X2Icon } from 'react-native-heroicons/outline';
import Homescreen from './screens/Homescreen';
import Categoriesscreen from './screens/Categoriesscreen';
import Accountscreen from './screens/Accountscreen';
import Searchscreen from './screens/Searchscreen';
import Learningscreen from './screens/Learningscreen';
import Entertainmentscreen from './screens/Entertainmentscreen';
import Fashionscreen from './screens/Fashionscreen';
import Personalcarescreen from './screens/Personalcarescreen';
import Technologyscreen from './screens/Technologyscreen';
import SellerProductScreen from './screens/Sellerproductscreen';
import WelcomeScreen from './screens/Welcomescreen';
import SettingsScreen from './screens/Settingscreen';
import LoginScreen from './screens/Loginscreen';
import ProfileScreen from './screens/Profilescreen';
import VirtualCardScreen from './screens/Virtualcardscreen';

// Screen and Tab setup
const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Custom Tab Bar component
const CustomTabBar = ({ state, descriptors, navigation }) => {
  const iconSize = width < 400 ? 24 : 28;

  const getIcon = (routeName, isFocused) => {
    const color = isFocused ? '#286EB5' : '#ffffff';
    switch (routeName) {
      case 'Home':
        return <HomeIcon width={iconSize} height={iconSize} color={color} />;
      case 'Categories':
        return <Squares2X2Icon width={iconSize} height={iconSize} color={color} />;
      case 'Account':
        return <UserIcon width={iconSize} height={iconSize} color={color} />;
      default:
        return <HomeIcon width={iconSize} height={iconSize} color={color} />;
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel !== undefined ? options.tabBarLabel : route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <TouchableOpacity key={index} onPress={onPress} style={styles.tab}>
              <View style={isFocused ? styles.focusedTab : null}>
                {getIcon(route.name, isFocused)}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// Stack Navigator for Home
const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Home" component={Homescreen} options={{ headerShown: false }} />
   
  </Stack.Navigator>
);

// Stack Navigator for Categories
const CategoriesStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Categories" component={Categoriesscreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);

// Stack Navigator for Account
const AccountStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Account" component={Accountscreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: 'transparent',
        position: 'absolute',
        borderTopWidth: 0,
        elevation: 0,
      },
    }}
    tabBar={(props) => <CustomTabBar {...props} />}
  >
    <Tab.Screen name="Home" component={HomeStack} options={{ tabBarLabel: 'Home' }} />
    <Tab.Screen name="Categories" component={CategoriesStack} options={{ tabBarLabel: 'Categories' }} />
    <Tab.Screen name="Account" component={AccountStack} options={{ tabBarLabel: 'Account' }} />
  </Tab.Navigator>
);


const Navigation = () => {
  

  

  return (
    <NavigationContainer >
      <Stack.Navigator>
          <Stack.Screen name="Splash" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen name="Search" component={Searchscreen} options={{ headerShown: false }} />
          <Stack.Screen name="Learning" component={Learningscreen} options={{ headerShown: false }} />
          <Stack.Screen name="Entertainment" component={Entertainmentscreen} options={{ headerShown: false }} />
          <Stack.Screen name="Fashion" component={Fashionscreen} options={{ headerShown: false }} />
          <Stack.Screen name="Personal" component={Personalcarescreen} options={{ headerShown: false }} />
          <Stack.Screen name="Technology" component={Technologyscreen} options={{ headerShown: false }} />
          <Stack.Screen name="Sellerproduct" component={SellerProductScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Auth" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Virtualcard" component={VirtualCardScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'transparent',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  tabBar: {
    flexDirection: 'row',
    height: height * 0.1,
    backgroundColor: 'orange',
    justifyContent: 'space-around',
    
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: height * 0.02,
  },
  focusedTab: {
    backgroundColor: '#ffffff',
    borderRadius: 50,
    padding: width * 0.01,
  },
});

export default Navigation;
