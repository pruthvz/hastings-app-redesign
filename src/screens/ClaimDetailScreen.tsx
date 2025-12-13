import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

// Mock data
const claimDetails = {
  id: "1",
  claimNumber: "#8291-32",
  title: "Accident Damage - Tesla Model 3",
  vehicle: "2023 Tesla Model 3",
  date: "28 Apr 2024",
  description: "Minor collision damage to front bumper and headlight.",
  status: "In Progress",
  claimHandler: "Emma Thompson",
  phoneNumber: "+44 20 7123 4567",
  email: "emma.t@hastingsdirect.com",
  estimatedValue: "£2,850",
  excessAmount: "£250",
  images: [
    "https://images.pexels.com/photos/2062566/pexels-photo-2062566.jpeg",
    "https://images.pexels.com/photos/9550866/pexels-photo-9550866.jpeg",
  ],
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
    {
      id: "4",
      title: "Repair in Progress",
      date: "Pending",
      status: "upcoming",
      icon: "cog",
    },
    {
      id: "5",
      title: "Claim Completed",
      date: "Pending",
      status: "upcoming",
      icon: "check-circle",
    },
  ],
};

const ClaimDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  const handleCall = () => {
    Linking.openURL(`tel:${claimDetails.phoneNumber}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${claimDetails.email}`);
  };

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

          <Text className="text-xl font-bold text-gray-900">Claim Details</Text>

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
          {/* Claim Header Card */}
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
                  <Text className="text-2xl font-bold text-gray-900 mb-2">
                    {claimDetails.title}
                  </Text>
                  <Text className="text-sm text-gray-500 mb-1">
                    Claim: {claimDetails.claimNumber}
                  </Text>
                  <Text className="text-sm text-gray-500">
                    Vehicle: {claimDetails.vehicle}
                  </Text>
                </View>

                <View className="bg-blue-100 px-4 py-2 rounded-full">
                  <Text className="text-blue-700 font-semibold text-sm">
                    {claimDetails.status}
                  </Text>
                </View>
              </View>

              {/* Claim Value Info */}
              <View className="bg-blue-50 rounded-xl p-4 border border-blue-200 mt-4">
                <View className="flex-row justify-between items-center">
                  <View>
                    <Text className="text-blue-600 text-sm mb-1">
                      Estimated Value
                    </Text>
                    <Text className="text-blue-800 font-bold text-xl">
                      {claimDetails.estimatedValue}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-blue-600 text-sm mb-1">Your Excess</Text>
                    <Text className="text-blue-800 font-semibold text-lg">
                      {claimDetails.excessAmount}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Claim Timeline */}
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
              <Text className="text-xl font-bold text-gray-900 mb-6">
                Claim Progress
              </Text>

              {claimDetails.timeline.map((item, index) => {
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
                              : item.icon === "calendar"
                              ? "calendar"
                              : item.icon === "cog"
                              ? "cog"
                              : "check-circle"
                          }
                          size={16}
                          color="white"
                        />
                      </View>
                      {index < claimDetails.timeline.length - 1 && (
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
                      <Text className="text-sm text-gray-500">{item.date}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </Animated.View>

          {/* Claim Details */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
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
                Claim Information
              </Text>

              <View className="space-y-4">
                <View className="flex-row justify-between pb-3 border-b border-gray-100">
                  <Text className="text-gray-500">Incident Date</Text>
                  <Text className="text-gray-900 font-semibold">
                    {claimDetails.date}
                  </Text>
                </View>

                <View className="flex-row justify-between pb-3 border-b border-gray-100">
                  <Text className="text-gray-500">Vehicle</Text>
                  <Text className="text-gray-900 font-semibold">
                    {claimDetails.vehicle}
                  </Text>
                </View>

                <View>
                  <Text className="text-gray-500 mb-2">Description</Text>
                  <Text className="text-gray-900 font-medium">
                    {claimDetails.description}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Photos Section */}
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
              <Text className="text-xl font-bold text-gray-900 mb-4">
                Submitted Photos
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 24 }}
              >
                {claimDetails.images.map((image, index) => (
                  <TouchableOpacity
                    key={index}
                    className="mr-4"
                    onPress={() => setSelectedImageIndex(index)}
                  >
                    <Image
                      source={{ uri: image }}
                      className="w-24 h-24 rounded-xl border border-gray-200"
                      style={{ resizeMode: "cover" }}
                    />
                  </TouchableOpacity>
                ))}

                <TouchableOpacity className="w-24 h-24 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 items-center justify-center">
                  <FontAwesome name="plus" size={20} color="#2563EB" />
                  <Text className="text-blue-600 text-xs mt-1 text-center">
                    Add Photo
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </Animated.View>

          {/* Claim Handler */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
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
                Your Claim Handler
              </Text>

              <View className="flex-row items-center mb-4">
                <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mr-4">
                  <FontAwesome name="user" size={20} color="#2563EB" />
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-900">
                    {claimDetails.claimHandler}
                  </Text>
                  <Text className="text-gray-500">Senior Claims Specialist</Text>
                </View>
              </View>

              <View className="flex-row space-x-3">
                <TouchableOpacity
                  className="flex-1 bg-blue-600 rounded-xl p-3 flex-row items-center justify-center"
                  onPress={handleCall}
                  style={{
                    shadowColor: "#2563EB",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 6,
                    elevation: 4,
                  }}
                >
                  <FontAwesome name="phone" size={16} color="white" />
                  <Text className="text-white font-semibold ml-2">Call</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-1 bg-gray-100 rounded-xl p-3 flex-row items-center justify-center"
                  onPress={handleEmail}
                >
                  <FontAwesome name="envelope" size={16} color="#6B7280" />
                  <Text className="text-gray-700 font-semibold ml-2">Email</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
            className="mx-6 mb-6"
          >
            <View className="space-y-3">
              <TouchableOpacity
                className="bg-blue-600 rounded-full py-4 px-6 flex-row items-center justify-center"
                style={{
                  shadowColor: "#2563EB",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 6,
                }}
              >
                <FontAwesome name="upload" size={18} color="white" />
                <Text className="text-white font-semibold text-base ml-2">
                  Upload Additional Documents
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-white border-2 border-blue-600 rounded-full py-4 px-6 flex-row items-center justify-center"
              >
                <FontAwesome name="edit" size={18} color="#2563EB" />
                <Text className="text-blue-600 font-semibold text-base ml-2">
                  Update Claim Information
                </Text>
              </TouchableOpacity>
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
          onPress={handleCall}
        >
          <FontAwesome name="phone" size={20} color="white" />
        </TouchableOpacity>

        {/* Image Modal */}
        {selectedImageIndex !== null && (
          <TouchableOpacity
            className="absolute inset-0 bg-black/90 items-center justify-center"
            style={{ zIndex: 1000 }}
            activeOpacity={1}
            onPress={() => setSelectedImageIndex(null)}
          >
            <Animated.View
              entering={FadeInUp.duration(300)}
              className="w-full h-4/5 items-center justify-center"
            >
              <Image
                source={{ uri: claimDetails.images[selectedImageIndex] }}
                className="w-11/12 h-11/12 rounded-2xl"
                style={{ resizeMode: "contain" }}
              />
              <TouchableOpacity
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full items-center justify-center"
                onPress={() => setSelectedImageIndex(null)}
              >
                <FontAwesome name="times" size={16} color="white" />
              </TouchableOpacity>
            </Animated.View>
          </TouchableOpacity>
        )}
      </SafeAreaView>
    </View>
  );
};

export default ClaimDetailScreen;
