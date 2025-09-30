import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MagnifyingGlassIcon } from 'react-native-heroicons/outline';
import { useNavigation } from '@react-navigation/native';

const Header = () => {
    const navigation = useNavigation();
  return (
    <View className="flex-row justify-between items-center p-4  bg-slate-100 shadow-lg">
      {/* Left Side - App Name */}
      <Text className="text-black text-lg font-bold">MyApp</Text>

      {/* Right Side - Search Button */}
      <TouchableOpacity onPress={() => navigation.navigate('Search')}>
        <MagnifyingGlassIcon  size={24} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
