import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

// Type definitions
interface RouteParams {
  id?: string;
  policy?: any;
  title?: string;
}

// Mock data fallback for home insurance
const mockHomeInsuranceDetails = {
  id: "2",
  type: "home",
  title: "42 Maple Street",
  policyNumber: "HD-HOM-2024-002341",
  property: {
    address: "42 Maple Street, London, SW1A 1AA",
    propertyType: "Semi-Detached House",
    bedrooms: 3,
    bathrooms: 2,
    yearBuilt: 1985,
    rebuiltValue: "£350,000",
  },
  cover: "Comprehensive Home Insurance",
  startDate: "23/08/2024",
  endDate: "23/08/2025",
  premium: {
    annual: "£1,874.40",
    monthly: "156.20",
    nextPayment: "23rd December 2024",
  },
  status: "active",
  coverage: {
    buildings: "£350,000",
    contents: "£75,000",
    personalPossessions: "£10,000",
    publicLiability: "£2,000,000",
  },
  documents: [
    { id: "1", name: "Home Insurance Policy", date: "23/08/2024" },
    { id: "2", name: "Insurance Certificate", date: "23/08/2024" },
    { id: "3", name: "Payment Schedule", date: "23/08/2024" },
    { id: "4", name: "Property Valuation", date: "15/08/2024" },
  ],
  add_ons: [
    "Emergency Home Assistance",
    "Legal Protection",
    "Family Legal Protection",
    "Home Emergency Cover",
  ],
};

const HomeInsurancePolicyDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // Get policy details and map properties correctly
  const passedPolicy = route.params?.policy;

  // Map the passed policy data to match expected structure
  const policy = passedPolicy
    ? {
        ...passedPolicy,
        title: passedPolicy.title || passedPolicy.address,
        policyNumber: passedPolicy.policyNumber || passedPolicy.number,
        cover:
          passedPolicy.cover ||
          passedPolicy.coverType ||
          "Comprehensive Home Insurance",
        startDate: passedPolicy.startDate,
        endDate: passedPolicy.expiryDate || passedPolicy.renewal,
        premium: {
          annual: `£${(
            (parseFloat(passedPolicy.premium?.replace(/[£\/month]/g, "")) ||
              156.2) * 12
          ).toFixed(2)}`,
          monthly: passedPolicy.premium?.replace(/[£\/month]/g, "") || "156.20",
          nextPayment: passedPolicy.nextPayment || "23rd December 2024",
        },
        status: passedPolicy.status?.toLowerCase() || "active",
        property: {
          address: passedPolicy.address || passedPolicy.title,
          propertyType: passedPolicy.propertyType || "Semi-Detached House",
          bedrooms: passedPolicy.bedrooms || 3,
          bathrooms: passedPolicy.bathrooms || 2,
          yearBuilt: passedPolicy.yearBuilt || 1985,
          rebuiltValue: passedPolicy.rebuiltValue || "£350,000",
        },
        coverage: passedPolicy.coverage || {
          buildings: "£350,000",
          contents: "£75,000",
          personalPossessions: "£10,000",
          publicLiability: "£2,000,000",
        },
        add_ons: passedPolicy.add_ons || mockHomeInsuranceDetails.add_ons,
        documents: passedPolicy.documents || mockHomeInsuranceDetails.documents,
      }
    : mockHomeInsuranceDetails;

  const quickActions = [
    {
      id: "1",
      title: "Make a Claim",
      iconName: "exclamation-triangle" as const,
      color: "#DC2626",
      bgColor: "#FEF2F2",
      onPress: () => navigation.navigate("NewClaim"),
    },
    {
      id: "2",
      title: "Documents",
      iconName: "file-text" as const,
      color: "#2563EB",
      bgColor: "#EFF6FF",
      onPress: () => navigation.navigate("Documents"),
    },
    {
      id: "3",
      title: "Edit Policy",
      iconName: "edit" as const,
      color: "#059669",
      bgColor: "#F0FDF4",
      onPress: () => navigation.navigate("EditPolicy"),
    },
    {
      id: "4",
      title: "Support",
      iconName: "headphones" as const,
      color: "#7C3AED",
      bgColor: "#FAF5FF",
      onPress: () => navigation.navigate("Support"),
    },
  ];

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Subtle gradient overlay */}
      <LinearGradient
        colors={["#f8fafc", "#f1f5f9", "#e2e8f0"]}
        className="absolute inset-0"
      />

      {/* Organic Background Shape for Contrast */}
      <View
        className="absolute bg-slate-800 rounded-full opacity-100"
        style={{
          top: -200,
          left: -100,
          width: 500,
          height: 500,
          transform: [{ rotate: "20deg" }, { scaleX: 1.2 }, { scaleY: 0.8 }],
        }}
      />

      <SafeAreaView className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Header */}
          <Animated.View
            entering={FadeInUp.duration(600)}
            className="px-6 pt-6 pb-8"
          >
            {/* Logo and Back Button */}
            <View className="flex-row items-center justify-between mb-6">
              <TouchableOpacity
                className="w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full items-center justify-center"
                onPress={() => navigation.goBack()}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                <FontAwesome name="chevron-left" size={16} color="#374151" />
              </TouchableOpacity>

              <Image
                source={require("../../assets/hastings.png")}
                style={{
                  width: 80,
                  height: 26,
                  resizeMode: "contain",
                }}
              />

              <View className="w-10" />
            </View>

            {/* Policy Header Card */}
            <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <View className="flex-row items-start justify-between mb-4">
                <View className="flex-1">
                  <Text className="text-2xl font-semibold text-gray-900 mb-2">
                    {policy.title}
                  </Text>
                  <Text className="text-gray-500 mb-1">
                    Policy: {policy.policyNumber}
                  </Text>
                  <Text className="text-gray-500">
                    Property: {policy.property.propertyType}
                  </Text>
                </View>

                <View className="flex-row items-center bg-green-50 px-3 py-1 rounded-full border border-green-200">
                  <View className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <Text className="text-green-700 text-sm font-medium capitalize">
                    {policy.status}
                  </Text>
                </View>
              </View>

              {/* Cover Info */}
              <View className="bg-red-50 rounded-xl p-4 border border-red-200">
                <Text className="text-red-800 font-semibold text-lg">
                  {policy.cover}
                </Text>
                <Text className="text-red-600 mt-1">
                  {policy.startDate} - {policy.endDate}
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Quick Actions
              </Text>
            </View>

            <View className="flex-row flex-wrap justify-between">
              {quickActions.map((action, index) => (
                <Animated.View
                  key={action.id}
                  entering={FadeInRight.delay(300 + index * 100).duration(400)}
                  className="w-[48%] mb-3"
                >
                  <TouchableOpacity
                    onPress={action.onPress}
                    className="bg-white/95 backdrop-blur-sm rounded-xl p-4 items-center"
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 12,
                      elevation: 4,
                    }}
                    activeOpacity={0.7}
                  >
                    <View
                      className="w-12 h-12 rounded-full items-center justify-center mb-3"
                      style={{ backgroundColor: action.bgColor }}
                    >
                      <FontAwesome
                        name={action.iconName}
                        size={20}
                        color={action.color}
                      />
                    </View>
                    <Text className="text-gray-900 font-medium text-center">
                      {action.title}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </Animated.View>

          {/* Payment Information */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Payment Details
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <View className="flex-row justify-between items-center mb-4">
                <View>
                  <Text className="text-gray-500 text-sm">Monthly Premium</Text>
                  <Text className="text-2xl font-semibold text-gray-900">
                    £{policy.premium.monthly}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-gray-500 text-sm">Annual Total</Text>
                  <Text className="text-lg font-medium text-gray-700">
                    {policy.premium.annual}
                  </Text>
                </View>
              </View>

              <View className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                <View className="flex-row items-center">
                  <FontAwesome name="calendar" size={16} color="#EA580C" />
                  <Text className="text-orange-800 font-medium ml-2">
                    Next Payment: {policy.premium.nextPayment}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Property Information */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Property Details
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <View className="space-y-4">
                <View className="flex-row justify-between">
                  <Text className="text-gray-500">Address</Text>
                  <Text className="text-gray-900 font-medium flex-1 text-right">
                    {policy.property.address}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-gray-500">Property Type</Text>
                  <Text className="text-gray-900 font-medium">
                    {policy.property.propertyType}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-gray-500">Bedrooms / Bathrooms</Text>
                  <Text className="text-gray-900 font-medium">
                    {policy.property.bedrooms} / {policy.property.bathrooms}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-gray-500">Year Built</Text>
                  <Text className="text-gray-900 font-medium">
                    {policy.property.yearBuilt}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-gray-500">Rebuild Value</Text>
                  <Text className="text-gray-900 font-medium">
                    {policy.property.rebuiltValue}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Coverage Information */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Coverage Limits
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <View className="space-y-4">
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <FontAwesome name="home" size={16} color="#DC2626" />
                    <Text className="text-gray-500 ml-2">Buildings Cover</Text>
                  </View>
                  <Text className="text-gray-900 font-semibold">
                    {policy.coverage.buildings}
                  </Text>
                </View>

                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <FontAwesome name="cube" size={16} color="#2563EB" />
                    <Text className="text-gray-500 ml-2">Contents Cover</Text>
                  </View>
                  <Text className="text-gray-900 font-semibold">
                    {policy.coverage.contents}
                  </Text>
                </View>

                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <FontAwesome name="briefcase" size={16} color="#059669" />
                    <Text className="text-gray-500 ml-2">
                      Personal Possessions
                    </Text>
                  </View>
                  <Text className="text-gray-900 font-semibold">
                    {policy.coverage.personalPossessions}
                  </Text>
                </View>

                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <FontAwesome name="shield" size={16} color="#7C3AED" />
                    <Text className="text-gray-500 ml-2">Public Liability</Text>
                  </View>
                  <Text className="text-gray-900 font-semibold">
                    {policy.coverage.publicLiability}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Add-ons */}
          <Animated.View
            entering={FadeInUp.delay(700).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Policy Add-ons
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <View className="space-y-3">
                {policy.add_ons.map((addon: string, index: number) => (
                  <View key={index} className="flex-row items-center">
                    <View className="w-6 h-6 bg-green-100 rounded-full items-center justify-center mr-3">
                      <FontAwesome name="check" size={12} color="#059669" />
                    </View>
                    <Text className="text-gray-900 font-medium">{addon}</Text>
                  </View>
                ))}
              </View>
            </View>
          </Animated.View>

          {/* Documents */}
          <Animated.View
            entering={FadeInUp.delay(800).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Policy Documents
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <View className="space-y-3">
                {policy.documents.map((document: any) => (
                  <TouchableOpacity
                    key={document.id}
                    className="flex-row items-center py-3 border-b border-gray-100"
                    onPress={() => navigation.navigate("Documents")}
                  >
                    <View className="w-10 h-10 bg-red-100 rounded-full items-center justify-center mr-3">
                      <FontAwesome
                        name="file-pdf-o"
                        size={16}
                        color="#DC2626"
                      />
                    </View>
                    <View className="flex-1">
                      <Text className="text-gray-900 font-medium">
                        {document.name}
                      </Text>
                      <Text className="text-gray-500 text-sm">
                        {document.date}
                      </Text>
                    </View>
                    <FontAwesome name="download" size={16} color="#6B7280" />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default HomeInsurancePolicyDetailScreen;
