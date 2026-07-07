import { Image, StatusBar, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";


type SplashScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList, "Splash">;
  
export default function SplashScreen() {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;
  const navigation = useNavigation<SplashScreenNavigationProp>();
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      const isAuthenticated = false;
      navigation.replace(isAuthenticated ? 'Main' : 'Auth');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Animated.View
          style={{ opacity, transform: [{ scale }] }}
          className="flex-1 bg-white items-center justify-center"
        >
          <Image
            source={require("../../assets/logo/chatsphere.png")}
            className="w-50 h-50"
            resizeMode="contain"
          />
        </Animated.View>
      </SafeAreaView>
    </>
  );
}