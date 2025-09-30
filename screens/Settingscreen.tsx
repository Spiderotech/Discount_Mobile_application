import React, { useState } from 'react';
import { View, Text, Switch, ScrollView,TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';

const SettingsScreen = () => {
  // States for each toggle switch
  const [subscribeEmails, setSubscribeEmails] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
      <View className="flex-row items-center mb-5 ">
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <ArrowLeftIcon size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold ml-4">Account Settings</Text>
      </View>
     
        

        {/* Subscribe to emails */}
        <View className="mb-5 border-b border-gray-300 pb-2">
          <Text className="text-lg font-medium">Subscribe to emails</Text>
          <Text className="text-sm text-gray-600 mb-2">
            I want to get the biggest deals, freshest discounts, and other fun stuff straight into my inbox.
          </Text>
          <Switch
            value={subscribeEmails}
            onValueChange={() => setSubscribeEmails(!subscribeEmails)}
            trackColor={{ false: '#ccc', true: '#4CAF50' }}
            thumbColor={subscribeEmails ? '#fff' : '#f4f3f4'}
          />
        </View>

        

        {/* Push notifications */}
        <View className="mb-5 border-b border-gray-300 pb-2">
          <Text className="text-lg font-medium">Push notifications</Text>
          <Text className="text-sm text-gray-600 mb-2">
            Opt in or out of notifications from us on your device.
          </Text>
          <Switch
            value={pushNotifications}
            onValueChange={() => setPushNotifications(!pushNotifications)}
            trackColor={{ false: '#ccc', true: '#4CAF50' }}
            thumbColor={pushNotifications ? '#fff' : '#f4f3f4'}
          />
        </View>

        {/* Account details */}
        <TouchableOpacity className="mb-5 border-b border-gray-300 pb-2" onPress={() => navigation.navigate('Profile')}>
          <Text className="text-lg font-medium">Account details</Text>
          <Text className="text-sm text-gray-600">Update your name</Text>
        </TouchableOpacity>

        <TouchableOpacity className="mb-5 border-b border-gray-300 pb-2"  onPress={() => navigation.navigate('Virtualcard')}>
          <Text className="text-lg font-medium">Virtual Card</Text>
          <Text className="text-sm text-gray-600">Are you interested in getting a virtual card.</Text>
        </TouchableOpacity>

        <View className="mb-5 border-b border-gray-300 pb-2">
          <Text className="text-lg font-medium">Verification Status</Text>
          <Text className="text-sm text-gray-600">Your company details and documents.</Text>
        </View>

        

        {/* Delete account */}
        <View className="mb-5 border-b border-gray-300 pb-2">
          <Text className="text-lg font-medium">Delete account</Text>
        </View>

        {/* Log out */}
        <View className="mb-5 border-b border-gray-300 pb-2">
          <Text className="text-lg font-medium">Log out</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;
