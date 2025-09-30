import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Configure Google Sign-In
    GoogleSignin.configure({
      webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com', // Use the webClientId from Google Cloud Console
      offlineAccess: true, // This ensures refresh token generation
    });
  }, []);

  // Function to handle Google login
  const onGoogleButtonPress = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('Google login success', userInfo);
      // You can now handle the user data, send it to your backend or navigate
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('User cancelled the login flow');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('Login is in progress');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log('Google Play Services not available or outdated');
      } else {
        console.log('Some other error occurred:', error);
      }
    }
  };

  return (
    <View className='flex-1 bg-orange-600'>
      <SafeAreaView className=' flex'>
        <View className=' flex-row justify-start'>
          <TouchableOpacity className=' bg-white p-3 rounded-full ml-4 mt-3' onPress={() => navigation.goBack()}>
            <ArrowLeftIcon size={20} color="red" />
          </TouchableOpacity>
        </View>
        <View className=' flex justify-center mt-5'>
          <Text className='text-white font-bold text-center text-3xl'>
            App name
          </Text>
          <Text className='text-white font-medium text-center text-lg p-10'>
            You're one step away from the delicious food being to order
          </Text>
        </View>
      </SafeAreaView>

      <View className='flex-1 bg-white px-8 pt-8 rounded-tl-full'>
        <View className='mt-32'>
          <GoogleSigninButton
            size={GoogleSigninButton.Size.Wide}
            color={GoogleSigninButton.Color.Light}
            onPress={onGoogleButtonPress}
          />
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
