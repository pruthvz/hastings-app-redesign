import React, { useState } from "react";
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
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

// Mock data for current claim
const currentClaim = {
  id: "1",
  claimNumber: "#8291-32",
  status: "In Progress",
  timeline: [
    {
      id: "1",
      title: "Claim Submitted",
      date: "Completed on Oct 12",
      status: "completed",
      icon: "check",
    },
    {
      id: "2",
      title: "Vehicle Assessment",
      date: "We are checking the damage now.",
      status: "in_progress",
      icon: "wrench",
    },
    {
      id: "3",
      title: "Repair Booking",
      date: "Coming up next",
      status: "upcoming",
      icon: "calendar",
    },
  ],
};

const ClaimsScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Light blue background */}
      <View className="absolute inset-0 bg-blue-50" />

      <SafeAreaView className="flex-1">
        {/* Top Navigation Bar */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <TouchableOpacity
            className="w-10 h-10 bg-white rounded-full items-center justify-center"
            onPress={() => navigation.goBack()}
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
            }}
          >
            <FontAwesome name="arrow-left" size={18} color="#2563EB" />
          </TouchableOpacity>

          <Text className="text-xl font-bold text-gray-900">Claims Center</Text>

          <TouchableOpacity
            className="px-4 py-2 bg-white rounded-full border border-blue-200"
            onPress={() => navigation.navigate("Support")}
          >
            <Text className="text-blue-600 font-semibold text-sm">Help</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {/* Need to make a new claim? Section */}
          <Animated.View
            entering={FadeInUp.duration(600)}
            className="mx-6 mt-6 mb-6"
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
              <Text className="text-2xl font-bold text-gray-900 mb-2">
                Need to make a new claim?
              </Text>
              <Text className="text-base text-gray-600 mb-6">
                Don't worry, we will guide you through every step.
              </Text>

              {/* Image placeholder - you can replace with actual image */}
              <View
                className="w-full h-40 bg-pink-100 rounded-xl mb-6 items-center justify-center"
                style={{ backgroundColor: "#FCE7F3" }}
              >
                <FontAwesome name="key" size={48} color="#EC4899" />
              </View>

              {/* Start New Claim Button */}
              <TouchableOpacity
                className="bg-blue-600 rounded-full py-4 px-6 flex-row items-center justify-center"
                onPress={() => navigation.navigate("NewClaim")}
                activeOpacity={0.8}
                style={{
                  shadowColor: "#2563EB",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 6,
                }}
              >
                <FontAwesome name="plus" size={18} color="white" />
                <Text className="text-white font-semibold text-base ml-2">
                  Start New Claim
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Your Current Claim Section */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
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
              <Text className="text-xl font-bold text-gray-900 mb-4">
                Your Current Claim
              </Text>

              {/* Claim Number and Status */}
              <View className="flex-row items-center justify-between mb-6">
                <View>
                  <Text className="text-xs text-gray-500 mb-1">
                    CLAIM NUMBER
                  </Text>
                  <Text className="text-2xl font-bold text-gray-900">
                    {currentClaim.claimNumber}
                  </Text>
                </View>
                <View className="bg-blue-100 px-4 py-2 rounded-full">
                  <Text className="text-blue-700 font-semibold text-sm">
                    {currentClaim.status}
                  </Text>
                </View>
              </View>

              {/* Progress Timeline */}
              <View className="mb-6">
                {currentClaim.timeline.map((item, index) => {
                  const isCompleted = item.status === "completed";
                  const isInProgress = item.status === "in_progress";
                  const isUpcoming = item.status === "upcoming";

                  return (
                    <View key={item.id} className="flex-row mb-4">
                      {/* Timeline Circle */}
                      <View className="items-center mr-4">
                        <View
                          className={`w-10 h-10 rounded-full items-center justify-center ${
                            isCompleted
                              ? "bg-blue-600"
                              : isInProgress
                              ? "bg-blue-600"
                              : "bg-gray-300"
                          }`}
                        >
                          <FontAwesome
                            name={
                              isCompleted
                                ? "check"
                                : isInProgress
                                ? "wrench"
                                : "calendar"
                            }
                            size={16}
                            color="white"
                          />
                        </View>
                        {index < currentClaim.timeline.length - 1 && (
                          <View
                            className={`w-0.5 h-12 mt-2 ${
                              isCompleted || isInProgress
                                ? "bg-blue-600"
                                : "bg-gray-300"
                            }`}
                          />
                        )}
                      </View>

                      {/* Timeline Content */}
                      <View className="flex-1 pb-2">
                        <Text
                          className={`text-base font-semibold mb-1 ${
                            isInProgress
                              ? "text-blue-600"
                              : isCompleted
                              ? "text-gray-900"
                              : "text-gray-500"
                          }`}
                        >
                          {item.title}
                        </Text>
                        <Text className="text-sm text-gray-500">
                          {item.date}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>

              {/* View Full Details Button */}
              <TouchableOpacity
                className="bg-white border-2 border-blue-600 rounded-full py-4 px-6 flex-row items-center justify-center"
                onPress={() =>
                  navigation.navigate("ClaimDetail", {
                    id: currentClaim.id,
                    title: "Current Claim",
                  })
                }
                activeOpacity={0.8}
              >
                <Text className="text-blue-600 font-semibold text-base">
                  View Full Details
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Did you know? Section */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-6"
          >
            <View
              className="bg-white rounded-2xl p-5"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
              }}
            >
              <View className="flex-row items-start">
                <View className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center mr-4 flex-shrink-0">
                  <FontAwesome name="info" size={18} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-bold text-gray-900 mb-2">
                    Did you know?
                  </Text>
                  <Text className="text-base text-gray-600">
                    You can upload photos of your car directly from your phone
                    camera to speed up the process.
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Floating Call Us Button */}
        <TouchableOpacity
          className="absolute bottom-8 right-6 w-14 h-14 rounded-full items-center justify-center"
          style={{
            backgroundColor: "#DC2626",
            shadowColor: "#DC2626",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 8,
          }}
          onPress={() => navigation.navigate("Support")}
        >
          <FontAwesome name="phone" size={20} color="white" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default ClaimsScreen;
