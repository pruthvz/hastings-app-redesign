import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  FadeInUp,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

// Mock data
const mockPolicies = [
  {
    id: "1",
    type: "Car Insurance",
    title: "Car Insurance",
    details: "Honda Jazz",
    policyNumber: "HD-884291-C",
    renewalDate: "12 Oct 2024",
    status: "Active",
    icon: "car",
    iconColor: "#2563EB",
    bgColor: "#EFF6FF",
  },
  {
    id: "2",
    type: "Home Insurance",
    title: "Home Insurance",
    details: "12 Oak Lane",
    policyNumber: "HD-992104-H",
    renewalDate: "05 Jan 2025",
    status: "Active",
    icon: "home",
    iconColor: "#F97316",
    bgColor: "#FFF7ED",
  },
  {
    id: "3",
    type: "Car Insurance",
    title: "Car Insurance",
    details: "2023 Tesla Model 3",
    policyNumber: "HD-CAR-2024-001578",
    renewalDate: "15 Dec 2025",
    status: "Active",
    icon: "car",
    iconColor: "#2563EB",
    bgColor: "#EFF6FF",
  },
];

const MyPoliciesScreen = () => {
  const navigation = useNavigation<any>();

  // Animation values for organic shape
  const rotation = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    // Subtle swaying motion (gentle tilt)
    rotation.value = withRepeat(
      withSequence(
        withTiming(2, { duration: 10000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-2, { duration: 10000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Very gentle floating vertical motion
    translateY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 8000, easing: Easing.inOut(Easing.sin) }),
        withTiming(8, { duration: 8000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Minimal pulsing scale
    scale.value = withRepeat(
      withSequence(
        withTiming(0.98, { duration: 7000, easing: Easing.inOut(Easing.quad) }),
        withTiming(1.02, { duration: 7000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );
  }, []);

  const animatedShapeStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotate: `${rotation.value}deg` },
        { translateY: translateY.value },
        { scaleX: scale.value * 1.2 },
        { scaleY: scale.value * 0.8 },
      ],
    };
  });

  const formatDate = (dateString: string) => {
    return dateString;
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Animated Organic Background Shape */}
      <Animated.View
        className="absolute bg-slate-800 rounded-full opacity-100"
        style={[
          {
            top: -200,
            left: -100,
            width: 500,
            height: 500,
          },
          animatedShapeStyle,
        ]}
      />

      {/* Subtle gradient overlay */}
      <LinearGradient
        colors={["#f8fafc", "#f1f5f9", "#e2e8f0"]}
        className="absolute inset-0"
      />

      <SafeAreaView className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Clean Header */}
          <Animated.View
            entering={FadeInUp.duration(600)}
            className="px-6 pt-6 pb-8"
          >
            {/* Logo */}
            <Image
              source={require("../../assets/hastings.png")}
              style={{
                width: 100,
                height: 32,
                resizeMode: "contain",
                marginBottom: 24,
              }}
            />

            {/* Welcome Message with readable background */}
            <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <Text className="text-lg text-gray-600 font-medium mb-2">
                Good afternoon,
              </Text>
              <Text className="text-4xl font-light text-gray-900 mb-3">
                My Policies
              </Text>
              <Text className="text-base text-gray-500">
                Manage your insurance coverage
              </Text>
            </View>
          </Animated.View>

          {/* Policy Cards Section */}
          <View className="mx-6 mb-8">
            {/* Policy Cards */}
            {mockPolicies.map((policy, index) => (
            <Animated.View
              key={policy.id}
              entering={FadeInUp.delay(index * 100).duration(400)}
              className="mb-4"
            >
              <View
                className="bg-white rounded-2xl p-5"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                {/* Policy Header */}
                <View className="flex-row items-center justify-between mb-4">
                  <View className="flex-row items-center flex-1">
                    {/* Icon */}
                    <View
                      className="w-12 h-12 rounded-full items-center justify-center mr-3"
                      style={{
                        backgroundColor:
                          policy.type === "Car Insurance"
                            ? "#EFF6FF"
                            : policy.type === "Home Insurance"
                            ? "#FFF7ED"
                            : "#F3F4F6",
                      }}
                    >
                      <FontAwesome
                        name={policy.icon as any}
                        size={24}
                        color={
                          policy.type === "Car Insurance"
                            ? "#2563EB"
                            : policy.type === "Home Insurance"
                            ? "#F97316"
                            : "#6B7280"
                        }
                      />
                    </View>

                    {/* Title and Details */}
                    <View className="flex-1">
                      <Text className="text-lg font-bold text-gray-900">
                        {policy.title}
                      </Text>
                      <Text className="text-sm text-gray-600 mt-1">
                        {policy.details}
                      </Text>
                    </View>

                    {/* Status Badge */}
                    <View
                      className={`px-3 py-1 rounded-full ${
                        policy.status === "Active"
                          ? "bg-green-100"
                          : "bg-yellow-100"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          policy.status === "Active"
                            ? "text-green-700"
                            : "text-orange-600"
                        }`}
                      >
                        {policy.status}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Policy Number */}
                <View className="mb-3">
                  <Text className="text-xs text-gray-500 mb-1">
                    Policy Number
                  </Text>
                  <Text className="text-base font-bold text-gray-900">
                    {policy.policyNumber}
                  </Text>
                </View>

                {/* Renewal Date */}
                <View className="mb-4">
                  <Text className="text-xs text-gray-500 mb-1">
                    RENEWAL DATE
                  </Text>
                  <Text className="text-base font-bold text-gray-900">
                    {formatDate(policy.renewalDate)}
                  </Text>
                </View>

                {/* Manage Policy Button */}
                <TouchableOpacity
                  className="bg-blue-600 rounded-xl py-4 px-4 flex-row items-center justify-between"
                  onPress={() => {
                    if (policy.type === "Car Insurance") {
                      navigation.navigate("PolicyDetail", { policy });
                    } else if (policy.type === "Home Insurance") {
                      navigation.navigate("HomeInsurancePolicyDetail", {
                        policy,
                      });
                    }
                  }}
                  activeOpacity={0.8}
                  style={{
                    shadowColor: "#2563EB",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 6,
                    elevation: 4,
                  }}
                >
                  <Text className="text-white font-semibold text-base">
                    Manage Policy
                  </Text>
                  <FontAwesome name="chevron-right" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
                </Animated.View>
            ))}

            {/* Add Another Policy Button */}
            <Animated.View entering={FadeInUp.delay(400).duration(400)}>
              <TouchableOpacity
                className="border-2 border-dashed border-gray-300 rounded-2xl py-5 px-5 flex-row items-center justify-center bg-gray-50"
                onPress={() => navigation.navigate("GetQuote")}
                activeOpacity={0.7}
              >
                <FontAwesome name="plus" size={20} color="#6B7280" />
                <Text className="text-gray-600 font-semibold text-base ml-2">
                  Add another policy
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default MyPoliciesScreen;
