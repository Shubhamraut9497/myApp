import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Welcome">;

export default function WelcomeScreen({ navigation }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),

      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-white">

        {/* Background Glow */}

        {/* <View className="absolute top-6 left-0 w-72 h-72 rounded-full bg-black/10" />

        <View className="absolute bottom-10 -right-16 w-60 h-60 rounded-full bg-black/10" /> */}

        <Animated.View
          style={{
            opacity,
            transform: [{ translateY }],
          }}
          className="flex-1 justify-center items-center px-8"
        >

          {/* Logo */}

          <View className="mb-10">
            <Image
              source={require("../../assets/logo/chatsphere.png")}
              className="w-44 h-44 rounded-full"
              resizeMode="cover"
            />

          </View>

          {/* Heading */}

          <Text className="text-zinc-600 text-lg mt-10">
            Welcome to
          </Text>

          <Text className="text-black font-bold text-5xl font-extrabold mt-2">
            ChatSphere
          </Text>

          {/* Subtitle */}

          <Text className="font-regular text-zinc-600 text-center text-lg leading-8 mt-6">
            Connect with friends, family and teams using secure,
            lightning-fast messaging.
          </Text>

        </Animated.View>

        {/* Bottom Section */}

        <View className="px-6 pb-10">

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate("Signup")}
            className="h-14 rounded-2xl bg-black justify-center items-center"
          >
            <Text className="text-white text-lg font-bold">
              Get Started →
            </Text>
          </TouchableOpacity>

          <View className="flex-row justify-center mt-7">

            <Text className="text-zinc-500 text-base">
              Already have an account?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Login")}
            >

              <Text className="text-black text-base font-semibold ml-2">
                Login
              </Text>

            </TouchableOpacity>

          </View>

        </View>
      </SafeAreaView>
    </>
  );
}