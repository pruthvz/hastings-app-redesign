import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome } from "@expo/vector-icons";
import { ScalableText } from "../components/ScalableText";

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }
    // Dummy login - just navigate to home
    navigation.replace("Main");
  };

  const handleFaceID = () => {
    // Dummy FaceID login
    Alert.alert("FaceID", "FaceID authentication successful", [
      { text: "OK", onPress: () => navigation.replace("Main") },
    ]);
  };

  const handleForgotPassword = () => {
    Alert.alert("Forgot Password", "Password reset link will be sent to your email");
  };

  const handleCallSupport = () => {
    Alert.alert("Support", "Calling support...");
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      <SafeAreaView className="flex-1">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingVertical: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Icon */}
          <View className="items-center mb-6">
            <View
              className="w-20 h-20 bg-blue-100 rounded-2xl items-center justify-center"
              style={{
                shadowColor: "#2563EB",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <View className="w-14 h-14 bg-blue-600 rounded-xl items-center justify-center">
                <FontAwesome name="shield" size={32} color="white" />
              </View>
            </View>
          </View>

          {/* Title */}
          <View className="items-center mb-2">
            <ScalableText className="text-4xl font-bold text-blue-900 mb-2">
              Welcome Back
            </ScalableText>
            <ScalableText className="text-base text-gray-600 text-center">
              Please enter your details to log in.
            </ScalableText>
          </View>

          {/* Email Input */}
          <View className="mt-8 mb-4">
            <ScalableText className="text-base font-bold text-blue-900 mb-2">
              Email Address
            </ScalableText>
            <TextInput
              className="bg-white border border-gray-300 rounded-xl px-4 py-4 text-base"
              placeholder="tap to enter email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{ fontSize: 16 }}
            />
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <ScalableText className="text-base font-bold text-blue-900 mb-2">
              Password
            </ScalableText>
            <View className="relative">
              <TextInput
                className="bg-white border border-gray-300 rounded-xl px-4 py-4 pr-20 text-base"
                placeholder="tap to enter password"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={{ fontSize: 16 }}
              />
              <TouchableOpacity
                className="absolute right-4 top-0 bottom-0 justify-center"
                onPress={() => setShowPassword(!showPassword)}
              >
                <ScalableText className="text-blue-600 font-medium">
                  Show
                </ScalableText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            className="self-end mb-6"
            onPress={handleForgotPassword}
          >
            <ScalableText className="text-gray-600 underline">
              I forgot my password
            </ScalableText>
          </TouchableOpacity>

          {/* Log Securely Button */}
          <TouchableOpacity
            className="bg-blue-600 rounded-xl py-4 px-6 items-center justify-center mb-6"
            onPress={handleLogin}
            activeOpacity={0.8}
            style={{
              shadowColor: "#2563EB",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
          >
            <ScalableText className="text-white font-bold text-lg">
              Log Securely
            </ScalableText>
          </TouchableOpacity>

          {/* Or Separator */}
          <View className="flex-row items-center mb-6">
            <View className="flex-1 h-px bg-gray-300" />
            <ScalableText className="mx-4 text-gray-400">or</ScalableText>
            <View className="flex-1 h-px bg-gray-300" />
          </View>

          {/* FaceID Button */}
          <TouchableOpacity
            className="bg-white border-2 border-blue-200 rounded-xl py-4 px-6 flex-row items-center justify-center mb-6"
            onPress={handleFaceID}
            activeOpacity={0.8}
          >
            <View className="w-8 h-8 bg-blue-100 rounded-full items-center justify-center mr-3">
              <FontAwesome name="user-circle" size={20} color="#2563EB" />
            </View>
            <ScalableText className="text-blue-600 font-semibold text-base">
              Log in with FaceID
            </ScalableText>
          </TouchableOpacity>

          {/* Register Link */}
          <View className="flex-row justify-center mb-6">
            <ScalableText className="text-gray-600">Not registered yet? </ScalableText>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <ScalableText className="text-blue-600 underline font-medium">
                Register now
              </ScalableText>
            </TouchableOpacity>
          </View>

          {/* Support Button */}
          <TouchableOpacity
            className="bg-gray-100 border border-gray-300 rounded-xl py-4 px-6 flex-row items-center justify-center"
            onPress={handleCallSupport}
            activeOpacity={0.8}
          >
            <FontAwesome name="headphones" size={18} color="#6B7280" />
            <ScalableText className="text-gray-700 font-medium ml-3">
              Need help? Call Support
            </ScalableText>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default LoginScreen;

