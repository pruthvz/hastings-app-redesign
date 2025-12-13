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

// Mock data fallback - enhanced with proper structure
const mockPolicyDetails = {
  id: "1",
  type: "car",
  title: "Car Insurance",
  details: "Honda Jazz",
  policyNumber: "HD-884291-C",
  renewalDate: "12 Oct 2024",
  status: "Active",
  vehicle: {
    registration: "SJ23 HDI",
    make: "Honda",
    model: "Jazz",
    year: 2023,
    value: "£18,500",
    useType: "Social, Domestic & Pleasure + Commuting",
    annualMileage: 12000,
    fuelType: "Petrol",
    engineSize: "1.5L",
  },
  cover: "Comprehensive",
  startDate: "12 Oct 2023",
  endDate: "12 Oct 2024",
  premium: {
    annual: "£1,074.00",
    monthly: "89.50",
    nextPayment: "12th November 2024",
  },
  excess: "£250.00",
  coverage: {
    vehicle: "£18,500",
    thirdParty: "Unlimited",
  },
  drivers: [
    { name: "Arthur Johnson", type: "Main Driver", age: 35, licenseYears: 12 },
    { name: "Sarah Johnson", type: "Named Driver", age: 32, licenseYears: 10 },
    { name: "Mark Johnson", type: "Named Driver", age: 28, licenseYears: 8 },
  ],
  documents: [
    { id: "1", name: "Policy Document", date: "12/10/2023" },
    { id: "2", name: "Insurance Certificate", date: "12/10/2023" },
    { id: "3", name: "Payment Schedule", date: "12/10/2023" },
  ],
  add_ons: ["Breakdown Cover", "Legal Protection", "Courtesy Car"],
};

const PolicyDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // Get policy details and map properties correctly
  const passedPolicy = route.params?.policy;

  // Map the passed policy data to match expected structure
  const policy = passedPolicy
    ? {
        ...mockPolicyDetails,
        ...passedPolicy,
        title: passedPolicy.title || mockPolicyDetails.title,
        details: passedPolicy.details || mockPolicyDetails.details,
        policyNumber: passedPolicy.policyNumber || mockPolicyDetails.policyNumber,
        renewalDate: passedPolicy.renewalDate || mockPolicyDetails.renewalDate,
        status: passedPolicy.status || mockPolicyDetails.status,
        vehicle: {
          ...mockPolicyDetails.vehicle,
          ...(passedPolicy.vehicle || {}),
          registration: passedPolicy.vehicle?.registration || mockPolicyDetails.vehicle.registration,
          make: passedPolicy.vehicle?.make || mockPolicyDetails.vehicle.make,
          model: passedPolicy.vehicle?.model || mockPolicyDetails.vehicle.model,
        },
        cover: passedPolicy.cover || mockPolicyDetails.cover,
        drivers: passedPolicy.drivers || mockPolicyDetails.drivers,
        add_ons: passedPolicy.add_ons || mockPolicyDetails.add_ons,
        documents: passedPolicy.documents || mockPolicyDetails.documents,
      }
    : mockPolicyDetails;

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
            {policy.vehicle?.make && policy.vehicle?.model
              ? `${policy.vehicle.make} ${policy.vehicle.model}`
              : policy.details || "My Car Policy"}
          </Text>

          <View className="w-10" />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Insured Vehicle Section */}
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
              {/* Vehicle Image Placeholder */}
              <View className="w-full h-48 relative overflow-hidden bg-blue-100 items-center justify-center">
                <FontAwesome name="car" size={64} color="#2563EB" />
                {/* Status Badge */}
                <View className="absolute top-4 right-4 bg-green-50 px-3 py-1.5 rounded-full flex-row items-center border border-green-200">
                  <FontAwesome name="check" size={12} color="#059669" />
                  <Text className="text-green-700 font-semibold text-xs ml-1.5">
                    {policy.status || "Active"}
                  </Text>
                </View>
              </View>

              {/* Vehicle Details */}
              <View className="p-6">
                <Text className="text-blue-600 text-xs font-semibold uppercase mb-2">
                  INSURED VEHICLE
                </Text>
                <Text className="text-2xl font-bold text-gray-900 mb-2">
                  {policy.vehicle?.make} {policy.vehicle?.model} {policy.vehicle?.year}
                </Text>
                <View className="flex-row items-center mb-4">
                  <FontAwesome name="briefcase" size={12} color="#6B7280" />
                  <Text className="text-gray-500 text-sm ml-2">
                    Policy #{policy.policyNumber}
                  </Text>
                </View>

                {/* Vehicle Registration - UK License Plate Style */}
                <View className="mb-3">
                  <Text className="text-gray-500 text-xs font-semibold mb-2">
                    Registration Number
                  </Text>
                  <View
                    className="bg-yellow-400 rounded-lg px-4 py-3 items-center justify-center border-2 border-gray-800"
                    style={{
                      backgroundColor: "#FFD700",
                      borderWidth: 3,
                      borderColor: "#000000",
                    }}
                  >
                    <Text
                      className="font-bold text-black tracking-wider"
                      style={{
                        fontSize: 24,
                        letterSpacing: 4,
                        fontFamily: "monospace",
                        fontWeight: "bold",
                      }}
                    >
                      {policy.vehicle?.registration || "SJ23 HDI"}
                    </Text>
                  </View>
                </View>

                {/* Vehicle Information Grid */}
                <View className="space-y-3">
                  <View className="flex-row justify-between items-center pb-2 border-b border-gray-100">
                    <Text className="text-gray-500 text-sm">Vehicle Value</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.vehicle?.value || "£18,500"}
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center pb-2 border-b border-gray-100">
                    <Text className="text-gray-500 text-sm">Use Type</Text>
                    <Text className="text-gray-900 font-medium text-right flex-1">
                      {policy.vehicle?.useType || "Social, Domestic & Pleasure + Commuting"}
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center pb-2 border-b border-gray-100">
                    <Text className="text-gray-500 text-sm">Annual Mileage</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.vehicle?.annualMileage?.toLocaleString() || "12,000"} miles
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-500 text-sm">Fuel Type</Text>
                    <Text className="text-gray-900 font-semibold">
                      {policy.vehicle?.fuelType || "Petrol"}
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
            <View className="flex-row justify-between">
              {/* Vehicle Cover Card */}
              <View
                className="bg-white rounded-xl p-4 flex-1 mr-2"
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
                <Text className="text-blue-600 text-sm font-medium mb-2">Vehicle</Text>
                <Text className="text-2xl font-bold text-gray-900">
                  {policy.vehicle?.value || "£18,500"}
                </Text>
              </View>

              {/* Third Party Cover Card */}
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
                <Text className="text-blue-600 text-sm font-medium mb-2">Third Party</Text>
                <Text className="text-2xl font-bold text-gray-900">
                  {policy.coverage?.thirdParty || "Unlimited"}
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
                <FontAwesome name="calendar" size={18} color="#2563EB" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Start Date</Text>
                  <Text className="text-gray-900 font-bold text-base">
                    {policy.startDate || "12 Oct 2023"}
                  </Text>
                </View>
              </View>

              {/* Renewal Date */}
              <View className="flex-row items-center mb-4 pb-4 border-b border-gray-100">
                <FontAwesome name="refresh" size={18} color="#2563EB" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Renewal Date</Text>
                  <View className="flex-row items-center">
                    <Text className="text-blue-600 font-bold text-base">
                      {policy.renewalDate || policy.endDate || "12 Oct 2024"}
                    </Text>
                    <View className="bg-blue-50 px-2 py-1 rounded-full ml-3">
                      <Text className="text-blue-600 text-xs font-medium">Upcoming</Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Your Excess */}
              <View className="flex-row items-center mb-4 pb-4 border-b border-gray-100">
                <FontAwesome name="money" size={18} color="#2563EB" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Your Excess</Text>
                  <Text className="text-gray-900 font-bold text-base">
                    {policy.excess || "£250.00"}
                  </Text>
                </View>
              </View>

              {/* Protection Level */}
              <View className="flex-row items-center">
                <FontAwesome name="shield" size={18} color="#2563EB" />
                <View className="flex-1 ml-4">
                  <Text className="text-gray-500 text-sm">Protection Level</Text>
                  <Text className="text-gray-900 font-bold text-base">
                    {policy.cover || "Comprehensive"}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Authorized Drivers Section */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Authorized Drivers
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
              {policy.drivers && policy.drivers.length > 0 ? (
                <View className="space-y-4">
                  {policy.drivers.map((driver: any, index: number) => {
                    const driverName = typeof driver === "string" ? driver : driver.name;
                    const driverType = typeof driver === "string" 
                      ? (driver.includes("Main") ? "Main Driver" : "Named Driver")
                      : driver.type;
                    const isMainDriver = driverType === "Main Driver";

                    return (
                      <View
                        key={index}
                        className={`flex-row items-center pb-4 ${
                          index < policy.drivers.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        }`}
                      >
                        <View
                          className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${
                            isMainDriver ? "bg-blue-100" : "bg-gray-100"
                          }`}
                        >
                          <FontAwesome
                            name="user"
                            size={20}
                            color={isMainDriver ? "#2563EB" : "#6B7280"}
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="text-gray-900 font-semibold text-base">
                            {driverName}
                          </Text>
                          <View className="flex-row items-center mt-1">
                            <Text className="text-gray-500 text-sm">
                              {driverType}
                            </Text>
                            {typeof driver === "object" && driver.licenseYears && (
                              <Text className="text-gray-500 text-sm ml-2">
                                • {driver.licenseYears} years licensed
                              </Text>
                            )}
                          </View>
                        </View>
                        {isMainDriver && (
                          <View className="bg-blue-50 px-3 py-1 rounded-full">
                            <Text className="text-blue-700 text-xs font-semibold">
                              Main
                            </Text>
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>
              ) : (
                <Text className="text-gray-500 text-center py-4">
                  No additional drivers listed
                </Text>
              )}
            </View>
          </Animated.View>

          {/* Policy Add-ons Section */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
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

export default PolicyDetailScreen;
