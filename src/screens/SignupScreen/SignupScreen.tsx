import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AuthStackParamList } from '../../navigation/types';

type SignupScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Signup'>;

type FieldKey = 'name' | 'email' | 'password' | 'phone' | 'profilePic';

export default function SignupScreen() {
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<FieldKey | null>(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleSignup = () => {
    navigation.navigate('Login');
  };

  // Shared style helper so the "focused" state gets a highlighted border + subtle glow
  const inputWrapperClass = (field: FieldKey) =>
    `flex-row items-center bg-zinc-100 rounded-2xl px-4 border ${focusedField === field ? 'border-black' : 'border-zinc-300'
    }`;

  const iconColor = (field: FieldKey) => (focusedField === field ? '#111827' : '#6B7280');

  const renderFieldIcon = (field: FieldKey) => {
    const icons: Record<FieldKey, string> = {
      name: 'person-outline',
      email: 'mail-outline',
      password: 'lock-closed-outline',
      phone: 'call-outline',
      profilePic: 'image-outline',
    };

    return <Ionicons name={icons[field]} size={18} color={iconColor(field)} />;
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-white">
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 bg-white"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 32 }}
          keyboardShouldPersistTaps="always"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View
            style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
            className="mb-8"
          >
            <View className="items-start mb-5">
              <Text className="text-black text-[32px] font-bold leading-9">Create account</Text>
              <Text className="text-zinc-600 text-base mt-2 leading-5">
                Sign up to get started with ChatSphere.
              </Text>
            </View>
          </Animated.View>

          {/* Form */}
          <Animated.View
            style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
            className="gap-4"
          >
            {/* Full Name */}
            <View>
              <Text className="text-black text-xs font-medium mb-1.5 ml-1">FULL NAME</Text>
              <View className={inputWrapperClass('name')}>
                {renderFieldIcon('name')}
                <TextInput
                  placeholder="John Doe"
                  placeholderTextColor="#6B7280"
                  value={name}
                  onChangeText={setName}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="flex-1 text-black text-base py-4 px-3"
                />
              </View>
            </View>

            {/* Email */}
            <View>
              <Text className="text-black text-xs font-medium mb-1.5 ml-1">EMAIL ADDRESS</Text>
              <View className={inputWrapperClass('email')}>
                {renderFieldIcon('email')}
                <TextInput
                  placeholder="you@example.com"
                  placeholderTextColor="#6B7280"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="flex-1 text-black text-base py-4 px-3"
                />
              </View>
            </View>

            {/* Password */}
            <View>
              <Text className="text-black text-xs font-medium mb-1.5 ml-1">PASSWORD</Text>
              <View className={inputWrapperClass('password')}>
                {renderFieldIcon('password')}
                <TextInput
                  placeholder="At least 8 characters"
                  placeholderTextColor="#6B7280"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="flex-1 text-black text-base py-4 px-3"
                />
                <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)} hitSlop={10}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Phone */}
            <View>
              <Text className="text-black text-xs font-medium mb-1.5 ml-1">PHONE NUMBER</Text>
              <View className={inputWrapperClass('phone')}>
                {renderFieldIcon('phone')}
                <TextInput
                  placeholder="+1 (555) 000-0000"
                  placeholderTextColor="#6B7280"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="flex-1 text-black text-base py-4 px-3"
                />
              </View>
            </View>

            {/* Profile Picture URL */}
            <View>
              <Text className="text-black text-xs font-medium mb-1.5 ml-1">
                PROFILE PICTURE URL <Text className="text-zinc-500">(optional)</Text>
              </Text>
              <View className={inputWrapperClass('profilePic')}>
                {renderFieldIcon('profilePic')}
                <TextInput
                  placeholder="https://..."
                  placeholderTextColor="#6B7280"
                  autoCapitalize="none"
                  value={profilePic}
                  onChangeText={setProfilePic}
                  onFocus={() => setFocusedField('profilePic')}
                  onBlur={() => setFocusedField(null)}
                  className="flex-1 text-black text-base py-4 px-3"
                />
              </View>
            </View>

            {/* Submit button */}
            <TouchableOpacity
              onPress={handleSignup}
              activeOpacity={0.85}
              className="mt-3 bg-black rounded-2xl py-4 items-center justify-center"
            >
              <Text className="text-white text-center font-semibold text-lg">Create account</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center my-2">
              <View className="flex-1 h-[1px] bg-zinc-300" />
              <Text className="text-zinc-500 text-xs mx-3">or</Text>
              <View className="flex-1 h-[1px] bg-zinc-300" />
            </View>

            {/* Login link */}
            <TouchableOpacity onPress={() => navigation.navigate('Welcome')} className="py-2">
              <Text className="text-center text-zinc-600 text-sm">
                Already have an account? <Text className="text-black font-semibold">Login</Text>
              </Text>
            </TouchableOpacity>

            {/* Terms */}
            <Text className="text-center text-zinc-500 text-xs leading-4 px-4 mt-1">
              By creating an account, you agree to our{' '}
              <Text className="text-zinc-500">Terms of Service</Text> and{' '}
              <Text className="text-zinc-500">Privacy Policy</Text>.
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>    </SafeAreaView>);
}