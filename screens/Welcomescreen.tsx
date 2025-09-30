import React from 'react';
import { SafeAreaView, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native'


const WelcomeScreen = () => {
    const navigation = useNavigation()
    setTimeout(() => {

        navigation.navigate('Main')
    
    
      }, 6000);
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-orange-500">
      <Text className="text-white text-4xl font-bold">MyApp</Text>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
