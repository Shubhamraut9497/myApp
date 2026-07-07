import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
} from 'react-native'; 

import UserCard from '../components/User/UserCard';
import { User } from '../types/userTypes';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState<string>("");


  // Fetch Users
  const fetchUsers = async () => {
    setLoading(true);
    setApiError(null);

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }

      const data: User[] = await response.json();

      setUsers(data);
    } catch (error: any) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial API Call
  useEffect(() => {
    fetchUsers();
  }, []);

  // Debug Users
  useEffect(() => {
    console.log('Users =>', users);
  }, [users]);

  // Render Each User
  const renderUser = useCallback(
    ({ item }: { item: User }) => {
      return <UserCard user={item} />;
    },
    []
  );

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  // Loading UI
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" />
        <Text className="mt-3 text-lg">Loading Users...</Text>
      </View>
    );
  }

  // Error UI
  if (apiError) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="text-red-500 text-lg">
          Error: {apiError}
        </Text>
      </View>
    );
  }
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-6 pt-6 pb-4 bg-white border-b border-slate-200">
        <Text className="text-3xl font-bold text-slate-900">Team Contacts</Text>
        <Text className="text-slate-500 mt-1">Browse the user directory with company and address details.</Text>
      </View>
      <TextInput
        placeholder="Search user here"
        value={search}
        onChangeText={(text) => setSearch(text)}
      />
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUser}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 32,
        }}
        ListHeaderComponent={
          <Text className="text-xl font-semibold text-slate-900 mb-4">
            Active Users
          </Text>
        }
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-10">
            <Text className="text-slate-500">No Users Found</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}