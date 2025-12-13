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
import { FontAwesome } from "@expo/vector-icons";
import { ScalableText } from "../components/ScalableText";

const RegisterScreen = () => {
  const navigation = useNavigation<any>();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleRegister = () => {
    if (!firstName || !lastName || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }
    if (!agreeToTerms) {
      Alert.alert("Error", "Please agree to Terms and Conditions");
      return;
    }
    // Dummy registration - just navigate to home
    Alert.alert("Success", "Account created successfully!", [
      { text: "OK", onPress: () => navigation.replace("Main") },
    ]);
  };

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />
      <SafeAreaView className="flex-1">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingVertical: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <TouchableOpacity
            className="mb-6"
            onPress={() => navigation.goBack()}
          >
            <FontAwesome name="arrow-left" size={24} color="#000000" />
          </TouchableOpacity>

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
                <FontAwesome name="user" size={28} color="white" />
              </View>
            </View>
          </View>

          {/* Title */}
          <View className="items-center mb-4">
            <ScalableText className="text-3xl font-bold text-gray-900 mb-3">
              Let's get you set up
            </ScalableText>
            <ScalableText className="text-base text-gray-700 text-center px-4">
              Please enter your details to create an account. We need this to identify you and manage your policy.
            </ScalableText>
          </View>

          {/* First Name Input */}
          <View className="mt-6 mb-4">
            <ScalableText className="text-base font-bold text-gray-900 mb-2">
              First Name
            </ScalableText>
            <TextInput
              className="bg-white border border-gray-300 rounded-xl px-4 py-4 text-base"
              placeholder="e.g. John"
              placeholderTextColor="#9CA3AF"
              value={firstName}
              onChangeText={setFirstName}
              autoCapitalize="words"
              style={{ fontSize: 16 }}
            />
          </View>

          {/* Last Name Input */}
          <View className="mb-4">
            <ScalableText className="text-base font-bold text-gray-900 mb-2">
              Last Name
            </ScalableText>
            <TextInput
              className="bg-white border border-gray-300 rounded-xl px-4 py-4 text-base"
              placeholder="e.g. Smith"
              placeholderTextColor="#9CA3AF"
              value={lastName}
              onChangeText={setLastName}
              autoCapitalize="words"
              style={{ fontSize: 16 }}
            />
          </View>

          {/* Email Input */}
          <View className="mb-4">
            <ScalableText className="text-base font-bold text-gray-900 mb-2">
              Email Address
            </ScalableText>
            <TextInput
              className="bg-white border border-gray-300 rounded-xl px-4 py-4 text-base"
              placeholder="name@example.com"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{ fontSize: 16 }}
            />
            <ScalableText className="text-sm text-gray-600 mt-2">
              We'll use this to send your policy documents.
            </ScalableText>
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <ScalableText className="text-base font-bold text-gray-900 mb-2">
              Password
            </ScalableText>
            <View className="relative">
              <TextInput
                className="bg-white border border-gray-300 rounded-xl px-4 py-4 pr-12 text-base"
                placeholder="Enter password"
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
                <FontAwesome
                  name={showPassword ? "eye-slash" : "eye"}
                  size={18}
                  color="#6B7280"
                />
              </TouchableOpacity>
            </View>
            <View className="flex-row items-center mt-2">
              <FontAwesome name="info-circle" size={14} color="#6B7280" />
              <ScalableText className="text-sm text-gray-600 ml-2">
                Must be at least 8 characters.
              </ScalableText>
            </View>
          </View>

          {/* Terms and Conditions */}
          <View className="flex-row items-start mb-6">
            <TouchableOpacity
              className="mr-3 mt-1"
              onPress={() => setAgreeToTerms(!agreeToTerms)}
            >
              <View
                className={`w-5 h-5 border-2 rounded items-center justify-center ${
                  agreeToTerms ? "bg-blue-600 border-blue-600" : "border-gray-400"
                }`}
              >
                {agreeToTerms && (
                  <FontAwesome name="check" size={12} color="white" />
                )}
              </View>
            </TouchableOpacity>
            <View className="flex-1 flex-row flex-wrap">
              <ScalableText className="text-sm text-gray-700">
                I agree to the{" "}
              </ScalableText>
              <TouchableOpacity onPress={() => Alert.alert("Terms", "Terms and Conditions")}>
                <ScalableText className="text-sm text-blue-600 underline">
                  Terms and Conditions
                </ScalableText>
              </TouchableOpacity>
              <ScalableText className="text-sm text-gray-700"> and </ScalableText>
              <TouchableOpacity onPress={() => Alert.alert("Privacy", "Privacy Policy")}>
                <ScalableText className="text-sm text-blue-600 underline">
                  Privacy Policy
                </ScalableText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Create Account Button */}
          <TouchableOpacity
            className="bg-blue-600 rounded-xl py-4 px-6 flex-row items-center justify-center mb-6"
            onPress={handleRegister}
            activeOpacity={0.8}
            style={{
              shadowColor: "#2563EB",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
          >
            <ScalableText className="text-white font-bold text-lg mr-2">
              Create Account
            </ScalableText>
            <FontAwesome name="arrow-right" size={18} color="white" />
          </TouchableOpacity>

          {/* Login Link */}
          <View className="flex-row justify-center">
            <ScalableText className="text-gray-600">Already have an account? </ScalableText>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <ScalableText className="text-blue-600 underline font-medium">
                Log in here
              </ScalableText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default RegisterScreen;

