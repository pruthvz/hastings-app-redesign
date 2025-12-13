import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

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
      title: "Documents",
      iconName: "file-text" as const,
      color: "#2563EB",
      bgColor: "#EFF6FF",
      onPress: () => navigation.navigate("Documents"),
    },
    {
      id: "2",
      title: "Make a Claim",
      iconName: "exclamation-triangle" as const,
      color: "#DC2626",
      bgColor: "#FEF2F2",
      onPress: () => navigation.navigate("NewClaim"),
    },
    {
      id: "3",
      title: "Renew Policy",
      iconName: "refresh" as const,
      color: "#059669",
      bgColor: "#ECFDF5",
      onPress: () => navigation.navigate("RenewPolicy"),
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

      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Top Navigation Bar */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 items-center justify-center"
          >
            <FontAwesome name="arrow-left" size={20} color="#2563EB" />
          </TouchableOpacity>

          <Text className="text-xl font-bold text-gray-900" numberOfLines={1}>
            {policy.title || "My Home Policy"}
          </Text>

          <View className="w-10" />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Insured Property Section */}
          <Animated.View entering={FadeInUp.duration(600)} className="mx-6 mt-6 mb-6">
            <View
              className="bg-white rounded-2xl overflow-hidden"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
              }}
            >
              {/* Property Image Placeholder */}
              <View className="w-full h-48 relative overflow-hidden bg-red-100 items-center justify-center">
                <FontAwesome name="home" size={64} color="#DC2626" />
                {/* Status Badge */}
                <View className="absolute top-4 right-4 bg-green-50 px-3 py-1.5 rounded-full flex-row items-center border border-green-200">
                  <FontAwesome name="check" size={12} color="#059669" />
                  <Text className="text-green-700 font-semibold text-xs ml-1.5">
                    {policy.status || "Active"}
                  </Text>
                </View>
              </View>

              {/* Property Details */}
              <View className="p-6">
                <Text className="text-red-600 text-xs font-semibold uppercase mb-2">
                  INSURED PROPERTY
                </Text>
                <Text className="text-2xl font-bold text-gray-900 mb-2">
                  {policy.property.propertyType}
                </Text>
                <View className="flex-row items-center mb-4">
                  <FontAwesome name="briefcase" size={12} color="#6B7280" />
                  <Text className="text-gray-500 text-sm ml-2">
                    Policy #{policy.policyNumber}
                  </Text>
                </View>

                {/* Property Address */}
                <View className="bg-red-50 rounded-xl p-3 mb-3">
                  <Text className="text-red-600 text-xs font-semibold mb-1">
                    Property Address
                  </Text>
                  <Text className="text-red-900 font-bold text-base">
                    {policy.property.address}
                  </Text>
                </View>

                {/* Property Information Grid */}
                <View className="space-y-3">
                  <View className="flex-row justify-between items-center pb-2 border-b border-gray-100">
                    <Text className="text-gray-500 text-sm">Rebuild Value</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.property.rebuiltValue}
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center pb-2 border-b border-gray-100">
                    <Text className="text-gray-500 text-sm">Bedrooms / Bathrooms</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.property.bedrooms} / {policy.property.bathrooms}
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-500 text-sm">Year Built</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.property.yearBuilt}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Your Coverage Section */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">Your Coverage</Text>
            <View className="flex-row justify-between mb-3">
              {/* Buildings Cover Card */}
              <View
                className="bg-white rounded-xl p-4 flex-1 mr-2"
                style={{
                  borderLeftWidth: 4,
                  borderLeftColor: "#DC2626",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3,
                }}
              >
                <Text className="text-red-600 text-sm font-medium mb-2">Buildings</Text>
                <Text className="text-2xl font-bold text-gray-900">
                  {policy.coverage.buildings}
                </Text>
              </View>

              {/* Contents Cover Card */}
              <View
                className="bg-white rounded-xl p-4 flex-1 ml-2"
                style={{
                  borderLeftWidth: 4,
                  borderLeftColor: "#2563EB",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3,
                }}
              >
                <Text className="text-blue-600 text-sm font-medium mb-2">Contents</Text>
                <Text className="text-2xl font-bold text-gray-900">
                  {policy.coverage.contents}
                </Text>
              </View>
            </View>

            <View className="flex-row justify-between">
              {/* Personal Possessions Card */}
              <View
                className="bg-white rounded-xl p-4 flex-1 mr-2"
                style={{
                  borderLeftWidth: 4,
                  borderLeftColor: "#059669",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3,
                }}
              >
                <Text className="text-green-600 text-sm font-medium mb-2">Personal</Text>
                <Text className="text-xl font-bold text-gray-900">
                  {policy.coverage.personalPossessions}
                </Text>
              </View>

              {/* Public Liability Card */}
              <View
                className="bg-white rounded-xl p-4 flex-1 ml-2"
                style={{
                  borderLeftWidth: 4,
                  borderLeftColor: "#7C3AED",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3,
                }}
              >
                <Text className="text-purple-600 text-sm font-medium mb-2">Liability</Text>
                <Text className="text-xl font-bold text-gray-900">
                  {policy.coverage.publicLiability}
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Quick Actions Section */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">Quick Actions</Text>
            <View className="flex-row flex-wrap justify-between">
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  onPress={action.onPress}
                  className="bg-white rounded-xl p-4 items-center mb-3"
                  style={{
                    width: "48%",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 3,
                  }}
                  activeOpacity={0.7}
                >
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center mb-2"
                    style={{ backgroundColor: action.bgColor }}
                  >
                    <FontAwesome
                      name={action.iconName}
                      size={20}
                      color={action.color}
                    />
                  </View>
                  <Text className="text-gray-900 font-medium text-sm text-center">
                    {action.title}
                  </Text>
                </TouchableOpacity>
              ))}

              {/* Call for Help Button - Full Width */}
              <TouchableOpacity
                className="bg-blue-600 rounded-xl py-4 px-6 flex-row items-center justify-center w-full mt-2"
                onPress={() => navigation.navigate("Support")}
                activeOpacity={0.8}
                style={{
                  shadowColor: "#2563EB",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 6,
                }}
              >
                <FontAwesome name="phone" size={18} color="white" />
                <Text className="text-white font-semibold text-base ml-2">
                  Call for Help
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Policy Details Section */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">Policy Details</Text>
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
              {/* Start Date */}
              <View className="flex-row items-center mb-4 pb-4 border-b border-gray-100">
                <FontAwesome name="calendar" size={18} color="#DC2626" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Start Date</Text>
                  <Text className="text-gray-900 font-bold text-base">
                    {policy.startDate || "23/08/2024"}
                  </Text>
                </View>
              </View>

              {/* Renewal Date */}
              <View className="flex-row items-center mb-4 pb-4 border-b border-gray-100">
                <FontAwesome name="refresh" size={18} color="#DC2626" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Renewal Date</Text>
                  <View className="flex-row items-center">
                    <Text className="text-red-600 font-bold text-base">
                      {policy.endDate || "23/08/2025"}
                    </Text>
                    <View className="bg-red-50 px-2 py-1 rounded-full ml-3">
                      <Text className="text-red-600 text-xs font-medium">Upcoming</Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Monthly Premium */}
              <View className="flex-row items-center mb-4 pb-4 border-b border-gray-100">
                <FontAwesome name="money" size={18} color="#DC2626" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Monthly Premium</Text>
                  <Text className="text-gray-900 font-bold text-base">
                    £{policy.premium.monthly}
                  </Text>
                </View>
              </View>

              {/* Protection Level */}
              <View className="flex-row items-center">
                <FontAwesome name="shield" size={18} color="#DC2626" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Protection Level</Text>
                  <Text className="text-gray-900 font-bold text-base">
                    {policy.cover || "Comprehensive Home Insurance"}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Policy Add-ons Section */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Policy Add-ons
            </Text>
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
              {policy.add_ons && policy.add_ons.length > 0 ? (
                <View className="space-y-3">
                  {policy.add_ons.map((addon: string, index: number) => (
                    <View
                      key={index}
                      className="flex-row items-center"
                    >
                      <View className="w-8 h-8 bg-green-100 rounded-full items-center justify-center mr-3">
                        <FontAwesome name="check" size={14} color="#059669" />
                      </View>
                      <Text className="text-gray-900 font-medium flex-1">
                        {addon}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text className="text-gray-500 text-center py-4">
                  No add-ons selected
                </Text>
              )}
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default HomeInsurancePolicyDetailScreen;
