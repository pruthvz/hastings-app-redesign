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
  claimNumber: "CLM-2024-7890123",
  title: "Accident Damage - Tesla Model 3",
  vehicle: "2023 Tesla Model 3",
  date: "28 Apr 2024",
  description: "Minor collision damage to front bumper and headlight.",
  status: "reviewing",
  type: "car",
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
      status: "submitted",
      date: "28 Apr 2024",
      message: "Claim submitted successfully",
      completed: true,
    },
    {
      id: "2",
      status: "reviewing",
      date: "29 Apr 2024",
      message: "Your claim is being reviewed by our claims team",
      completed: true,
    },
    {
      id: "3",
      status: "more_info",
      date: "30 Apr 2024",
      message:
        "Additional information requested: Please provide repair shop estimate",
      completed: false,
    },
    {
      id: "4",
      status: "approved",
      date: "Pending",
      message: "Claim approval",
      completed: false,
    },
    {
      id: "5",
      status: "processing",
      date: "Pending",
      message: "Payment processing",
      completed: false,
    },
    {
      id: "6",
      status: "completed",
      date: "Pending",
      message: "Claim completed",
      completed: false,
    },
  ],
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "submitted":
    case "reviewing":
    case "processing":
      return "#2563EB"; // Blue
    case "more_info":
      return "#F59E0B"; // Amber
    case "approved":
      return "#10B981"; // Emerald
    case "completed":
      return "#059669"; // Green
    case "declined":
      return "#DC2626"; // Red
    default:
      return "#6B7280"; // Gray
  }
};

const getStatusBgColor = (status: string) => {
  switch (status) {
    case "submitted":
    case "reviewing":
    case "processing":
      return "#EFF6FF"; // Blue bg
    case "more_info":
      return "#FFFBEB"; // Amber bg
    case "approved":
      return "#D1FAE5"; // Emerald bg
    case "completed":
      return "#ECFDF5"; // Green bg
    case "declined":
      return "#FEF2F2"; // Red bg
    default:
      return "#F3F4F6"; // Gray bg
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "submitted":
      return "Submitted";
    case "reviewing":
      return "Under Review";
    case "more_info":
      return "Info Needed";
    case "approved":
      return "Approved";
    case "processing":
      return "Processing";
    case "completed":
      return "Completed";
    case "declined":
      return "Declined";
    default:
      return "Unknown";
  }
};

const TimelineItem = ({ item, isLast }: { item: any; isLast: boolean }) => {
  const statusColor = getStatusColor(item.status);

  return (
    <View className="flex-row">
      <View className="items-center mr-4">
        <View
          className="w-4 h-4 rounded-full border-2"
          style={{
            backgroundColor: item.completed ? statusColor : "transparent",
            borderColor: statusColor,
          }}
        />
        {!isLast && (
          <View
            className="w-0.5 h-12 mt-2"
            style={{
              backgroundColor: item.completed ? statusColor : "#E5E7EB",
            }}
          />
        )}
      </View>
      <View className="flex-1 pb-6">
        <Text className="text-gray-500 text-sm">{item.date}</Text>
        <Text className="text-gray-900 font-medium mt-1">{item.message}</Text>
      </View>
    </View>
  );
};

const ClaimDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  const statusColor = getStatusColor(claimDetails.status);
  const statusBgColor = getStatusBgColor(claimDetails.status);
  const statusLabel = getStatusLabel(claimDetails.status);

  const handleCall = () => {
    Linking.openURL(`tel:${claimDetails.phoneNumber}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${claimDetails.email}`);
  };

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

            {/* Claim Header Card */}
            <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <View className="flex-row items-start justify-between mb-4">
                <View className="flex-1">
                  <Text className="text-2xl font-semibold text-gray-900 mb-2">
                    {claimDetails.title}
                  </Text>
                  <Text className="text-gray-500 mb-1">
                    Claim: {claimDetails.claimNumber}
                  </Text>
                  <Text className="text-gray-500">
                    Vehicle: {claimDetails.vehicle}
                  </Text>
                </View>

                <View
                  className="px-3 py-1 rounded-full"
                  style={{ backgroundColor: statusBgColor }}
                >
                  <Text
                    className="text-sm font-medium"
                    style={{ color: statusColor }}
                  >
                    {statusLabel}
                  </Text>
                </View>
              </View>

              {/* Claim Value Info */}
              <View className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <View className="flex-row justify-between items-center">
                  <View>
                    <Text className="text-blue-600 text-sm">
                      Estimated Value
                    </Text>
                    <Text className="text-blue-800 font-semibold text-lg">
                      {claimDetails.estimatedValue}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-blue-600 text-sm">Your Excess</Text>
                    <Text className="text-blue-800 font-medium">
                      {claimDetails.excessAmount}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Claim Details */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Claim Details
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
                  <Text className="text-gray-500">Incident Date</Text>
                  <Text className="text-gray-900 font-medium">
                    {claimDetails.date}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-gray-500">Vehicle</Text>
                  <Text className="text-gray-900 font-medium">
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
            entering={FadeInUp.delay(300).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Submitted Photos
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
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Your Claim Handler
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
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <View className="flex-row items-center mb-3">
                    <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mr-3">
                      <FontAwesome name="user" size={20} color="#2563EB" />
                    </View>
                    <View>
                      <Text className="text-lg font-semibold text-gray-900">
                        {claimDetails.claimHandler}
                      </Text>
                      <Text className="text-gray-500">
                        Senior Claims Specialist
                      </Text>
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
                      <Text className="text-white font-medium ml-2">Call</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      className="flex-1 bg-gray-100 rounded-xl p-3 flex-row items-center justify-center"
                      onPress={handleEmail}
                    >
                      <FontAwesome name="envelope" size={16} color="#6B7280" />
                      <Text className="text-gray-700 font-medium ml-2">
                        Email
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Timeline */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Claim Timeline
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
              {claimDetails.timeline.map((item, index) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  isLast={index === claimDetails.timeline.length - 1}
                />
              ))}
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="space-y-3">
              <TouchableOpacity
                className="bg-blue-600 rounded-xl p-4 flex-row items-center justify-center"
                style={{
                  shadowColor: "#2563EB",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 6,
                  elevation: 4,
                }}
              >
                <FontAwesome name="upload" size={18} color="white" />
                <Text className="text-white font-semibold text-base ml-3">
                  Upload Additional Documents
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-4 flex-row items-center justify-center"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 3,
                  elevation: 2,
                }}
              >
                <FontAwesome name="edit" size={18} color="#6B7280" />
                <Text className="text-gray-700 font-medium text-base ml-3">
                  Update Claim Information
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>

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
