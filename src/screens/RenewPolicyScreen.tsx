import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

const RenewPolicyScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // Get policy from route params or use default
  const passedPolicy = route.params?.policy;
  const policy = passedPolicy || {
    title: "Car Insurance",
    details: "Honda Jazz",
    policyNumber: "HD-884291-C",
    renewalDate: "12 Oct 2024",
    status: "Active",
    vehicle: {
      make: "Honda",
      model: "Jazz",
      year: 2023,
    },
    premium: {
      annual: "£1,074.00",
      monthly: "89.50",
    },
  };

  const [selectedOption, setSelectedOption] = useState("same");

  // Calculate renewal dates
  const currentExpiry = policy.renewalDate || "12 Oct 2024";
  const newRenewalDate = "12 Oct 2025"; // Next year
  const currentPremium = policy.premium?.annual || "£1,074.00";
  const newPremium = "£1,089.00"; // Slightly higher for renewal

  const handleRenewal = () => {
    Alert.alert(
      "Renewal Confirmed",
      "Your policy renewal has been confirmed. You will receive an email confirmation shortly.",
      [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const renewalOptions = [
    {
      id: "same",
      title: "Renew with same coverage",
      description: "Keep your current coverage and benefits",
      price: currentPremium,
      icon: "check-circle",
      color: "#059669",
      bgColor: "#ECFDF5",
    },
    {
      id: "modify",
      title: "Modify coverage",
      description: "Update your policy before renewing",
      price: "Quote required",
      icon: "edit",
      color: "#2563EB",
      bgColor: "#EFF6FF",
    },
    {
      id: "quote",
      title: "Get new quote",
      description: "Compare prices and find better deals",
      price: "1-2 days",
      icon: "search",
      color: "#DC2626",
      bgColor: "#FEF2F2",
    },
  ];

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Top Navigation Bar */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 items-center justify-center"
          >
            <FontAwesome name="arrow-left" size={20} color="#2563EB" />
          </TouchableOpacity>

          <Text className="text-xl font-bold text-gray-900">Renew Policy</Text>

          <View className="w-10" />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Policy Summary Card */}
          <Animated.View entering={FadeInUp.duration(600)} className="mx-6 mt-6 mb-6">
            <View
              className="bg-white rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
              }}
            >
              <View className="flex-row items-start justify-between mb-4">
                <View className="flex-1">
                  <Text className="text-blue-600 text-xs font-semibold uppercase mb-2">
                    CURRENT POLICY
                  </Text>
                  <Text className="text-2xl font-bold text-gray-900 mb-2">
                    {policy.vehicle?.make && policy.vehicle?.model
                      ? `${policy.vehicle.make} ${policy.vehicle.model}`
                      : policy.details || policy.title}
                  </Text>
                  <Text className="text-gray-500 text-sm">
                    Policy #{policy.policyNumber}
                  </Text>
                </View>
                <View className="bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
                  <Text className="text-green-700 font-semibold text-xs">
                    {policy.status || "Active"}
                  </Text>
                </View>
              </View>

              <View className="bg-blue-50 rounded-xl p-4 border border-blue-200 mt-4">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-blue-600 text-sm mb-1">Current Premium</Text>
                    <Text className="text-blue-800 font-bold text-xl">
                      {currentPremium}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-blue-600 text-sm mb-1">Expires</Text>
                    <Text className="text-blue-800 font-semibold text-base">
                      {currentExpiry}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Renewal Date Warning */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-6"
          >
            <View
              className="bg-orange-50 rounded-xl p-4 border border-orange-200 flex-row items-start"
            >
              <FontAwesome name="exclamation-triangle" size={20} color="#EA580C" />
              <View className="flex-1 ml-3">
                <Text className="text-orange-800 font-semibold text-sm mb-1">
                  Policy Expiring Soon
                </Text>
                <Text className="text-orange-700 text-sm">
                  Your policy expires on {currentExpiry}. Renew before this date to
                  avoid any gaps in coverage.
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Renewal Options */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Choose Renewal Option
            </Text>

            {renewalOptions.map((option, index) => (
              <TouchableOpacity
                key={option.id}
                onPress={() => setSelectedOption(option.id)}
                className={`mb-3 rounded-xl p-4 border-2 ${
                  selectedOption === option.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 bg-white"
                }`}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: selectedOption === option.id ? 0.15 : 0.05,
                  shadowRadius: 8,
                  elevation: selectedOption === option.id ? 4 : 2,
                }}
                activeOpacity={0.7}
              >
                <View className="flex-row items-start">
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center mr-4"
                    style={{ backgroundColor: option.bgColor }}
                  >
                    <FontAwesome name={option.icon as any} size={20} color={option.color} />
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1">
                      <Text
                        className={`font-bold text-base ${
                          selectedOption === option.id
                            ? "text-blue-900"
                            : "text-gray-900"
                        }`}
                      >
                        {option.title}
                      </Text>
                      {selectedOption === option.id && (
                        <View className="w-5 h-5 bg-blue-600 rounded-full items-center justify-center">
                          <FontAwesome name="check" size={12} color="white" />
                        </View>
                      )}
                    </View>
                    <Text className="text-gray-600 text-sm mb-2">
                      {option.description}
                    </Text>
                    <Text
                      className={`font-semibold text-sm ${
                        selectedOption === option.id
                          ? "text-blue-700"
                          : "text-gray-700"
                      }`}
                    >
                      {option.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </Animated.View>

          {/* New Policy Details (if same coverage selected) */}
          {selectedOption === "same" && (
            <Animated.View
              entering={FadeInUp.delay(400).duration(600)}
              className="mx-6 mb-6"
            >
              <View
                className="bg-white rounded-2xl p-6"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 12,
                  elevation: 4,
                }}
              >
                <Text className="text-lg font-bold text-gray-900 mb-4">
                  Renewal Summary
                </Text>

                <View className="space-y-4">
                  <View className="flex-row justify-between items-center pb-3 border-b border-gray-100">
                    <Text className="text-gray-500">New Renewal Date</Text>
                    <Text className="text-gray-900 font-bold">{newRenewalDate}</Text>
                  </View>

                  <View className="flex-row justify-between items-center pb-3 border-b border-gray-100">
                    <Text className="text-gray-500">New Annual Premium</Text>
                    <Text className="text-blue-600 font-bold text-lg">{newPremium}</Text>
                  </View>

                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-500">Coverage</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.cover || "Comprehensive"}
                    </Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          )}

          {/* Important Information */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-6"
          >
            <View
              className="bg-gray-50 rounded-xl p-4 border border-gray-200"
            >
              <View className="flex-row items-start mb-3">
                <FontAwesome name="info-circle" size={18} color="#6B7280" />
                <View className="flex-1 ml-3">
                  <Text className="text-gray-700 text-sm font-medium mb-1">
                    What happens next?
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    {selectedOption === "same"
                      ? "Your renewal will be processed immediately. You'll receive confirmation via email and your new policy documents within 24 hours."
                      : selectedOption === "modify"
                      ? "A member of our team will contact you within 24 hours to discuss your policy modifications."
                      : "We'll search for the best deals and send you a comparison quote within 1-2 business days."}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Continue Button */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
            className="mx-6 mb-6"
          >
            <TouchableOpacity
              className="bg-blue-600 rounded-xl py-4 px-6 flex-row items-center justify-center"
              onPress={handleRenewal}
              activeOpacity={0.8}
              style={{
                shadowColor: "#2563EB",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 6,
              }}
            >
              <Text className="text-white font-semibold text-base">
                {selectedOption === "same"
                  ? "Confirm Renewal"
                  : selectedOption === "modify"
                  ? "Request Modification"
                  : "Get New Quote"}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default RenewPolicyScreen;
