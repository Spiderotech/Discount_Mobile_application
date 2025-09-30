import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AcademicCapIcon, TagIcon, DevicePhoneMobileIcon, HeartIcon, WrenchScrewdriverIcon } from 'react-native-heroicons/outline';

const Categoriesscreen = () => {
  const navigation = useNavigation(); // Use the navigation hook

  // Dummy category data with name, icon, background color, and target screen
  const categories = [
    { name: 'Learning & Earning', icon: <AcademicCapIcon size={24} color="black" />, bgColor: 'bg-teal-100', screen: 'Learning' },
    { name: 'Fashion', icon: <TagIcon size={24} color="black" />, bgColor: 'bg-pink-200', screen: 'Fashion' },
    { name: 'Entertainment & Lifestyle', icon: <WrenchScrewdriverIcon size={24} color="black" />, bgColor: 'bg-yellow-200', screen: 'Entertainment' },
    { name: 'Technology', icon: <DevicePhoneMobileIcon size={24} color="black" />, bgColor: 'bg-blue-100', screen: 'Technology' },
    { name: 'Personal Care', icon: <HeartIcon size={24} color="black" />, bgColor: 'bg-lime-200', screen: 'Personal' },
  ];

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header */}
      <View className="p-4 border-b border-gray-200">
        <Text className="text-2xl font-bold">Appname</Text>
      </View>

      {/* Category Grid */}
      <View className="p-4 grid grid-cols-2 gap-4">
        {categories.map((category, index) => (
          <TouchableOpacity
            key={index}
            className={`flex-row items-center ${category.bgColor} p-4 rounded-lg`}
            onPress={() => navigation.navigate(category.screen)} // Navigate to the specific screen
          >
            <View className="mr-4">{category.icon}</View>
            <Text className="text-lg">{category.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default Categoriesscreen;
