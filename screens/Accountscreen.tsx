import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ArrowRightIcon,ChevronRightIcon } from 'react-native-heroicons/outline'; // For arrow icons
import { useNavigation } from '@react-navigation/native';

const AccountScreen = () => {
    const navigation = useNavigation();

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header */}
      <View className="p-4 border-b border-gray-200 shadow-lg">
        <Text className="text-2xl font-bold">Appname</Text>
      </View>
      {/* Login Option */}
      <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center" onPress={() => navigation.navigate('Auth')}>
        <Text className="text-lg">Log in</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>
       {/* Settings Option */}
       <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center" onPress={() => navigation.navigate('Settings')}>
        <Text className="text-lg">Account</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>


      {/* Support Option */}
      <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-lg">Support</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>

      {/* Accessibility Option */}
      <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-lg">Accessibility</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>

     
      {/* Additional Options */}
      <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-lg">Terms of Service</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>

      <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-lg">Cookie Policy</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>

      <TouchableOpacity className="p-4 border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-lg">Privacy Policy</Text>
        <ChevronRightIcon color="gray" size={20} />
      </TouchableOpacity>

      {/* App Version */}
      <View className="p-4 border-t mt-4 border-gray-200">
        <Text className="text-gray-600">App version 1.0.0</Text>
      </View>
    </ScrollView>
  );
};

export default AccountScreen;
