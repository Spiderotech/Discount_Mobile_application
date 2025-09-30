import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { ArrowLeftIcon } from 'react-native-heroicons/outline';

const ProfileScreen = () => {
  const navigation = useNavigation(); // Access navigation for back functionality

  // State to manage name
  const [name, setName] = useState('John Doe');
  const [isEditing, setIsEditing] = useState(false);

  // Dummy data for profile
  const email = 'johndoe@example.com';
  const profileImage = 'https://via.placeholder.com/150'; // Replace with actual image URL

  // Function to handle the name update
  const handleUpdateName = () => {
    setIsEditing(false);
    Alert.alert('Profile Updated', `Your name has been updated to ${name}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header with Back Arrow */}
      <View className="flex-row items-center p-4 bg-white shadow-md">
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <ArrowLeftIcon size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold ml-4 ">Profile</Text>
      </View>

      {/* Profile Content */}
      <View className="flex-1 p-5">
        <View className="items-center mb-8">
          <Image
            source={{ uri: profileImage }}
            className="w-32 h-32 rounded-full mb-4"
          />
          <Text className="text-lg text-gray-600">{email}</Text>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-medium mb-2">Name</Text>
          {isEditing ? (
            <TextInput
              value={name}
              onChangeText={setName}
              className="border border-gray-300 rounded-md px-4 py-2 text-lg"
            />
          ) : (
            <Text className="text-lg border-b border-gray-300 py-2">{name}</Text>
          )}
        </View>

        {isEditing ? (
          <TouchableOpacity
            onPress={handleUpdateName}
            className="bg-blue-600 py-2 px-4 rounded-md"
          >
            <Text className="text-white text-center">Save Changes</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => setIsEditing(true)}
            className="bg-blue-600 py-2 px-4 rounded-md"
          >
            <Text className="text-white text-center">Edit Name</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;
