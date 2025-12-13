import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  FadeInUp,
  FadeInRight,
  FadeInDown,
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
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "car" | "home">("all");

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

  // Filter policies based on search and filter
  const filteredPolicies = mockPolicies.filter((policy) => {
    const matchesSearch =
      policy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.policyNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "car" && policy.type === "Car Insurance") ||
      (selectedFilter === "home" && policy.type === "Home Insurance");

    return matchesSearch && matchesFilter;
  });

  // Calculate stats
  const totalPolicies = mockPolicies.length;
  const activePolicies = mockPolicies.filter((p) => p.status === "Active").length;

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />

      {/* Subtle gradient overlay */}
      <LinearGradient
        colors={["#f8fafc", "#f1f5f9", "#e2e8f0"]}
        className="absolute inset-0"
      />

      {/* Animated Organic Background Shape */}
      <Animated.View
        className="absolute rounded-full opacity-100"
        style={[
          {
            backgroundColor: "#1e293b",
            top: -200,
            left: -100,
            width: 500,
            height: 500,
          },
          animatedShapeStyle,
        ]}
      />

      <SafeAreaView className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Header Section */}
          <Animated.View
            entering={FadeInDown.duration(500)}
            className="px-6 pt-4 pb-6"
          >
            {/* Top Bar */}
            <View className="flex-row items-center justify-between mb-6">
              <View className="flex-1 mr-3">
                {/* Hastings Logo */}
                <Image
                  source={require("../../assets/hastings.png")}
                  style={{
                    width: 100,
                    height: 32,
                    resizeMode: "contain",
                    marginBottom: 12,
                  }}
                />
                <View>
                  <Text className="text-white/80 text-sm font-medium mb-1">
                    Your Policies
                  </Text>
                  <Text className="text-white text-2xl font-bold" numberOfLines={1}>
                    Insurance Portfolio
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                className="w-10 h-10 bg-gray-200 rounded-full items-center justify-center flex-shrink-0"
                onPress={() => navigation.navigate("Support")}
              >
                <FontAwesome name="bell" size={18} color="#374151" />
              </TouchableOpacity>
            </View>

            {/* Stats Cards */}
            <View className="flex-row gap-3 mb-4">
              <Animated.View
                entering={FadeInUp.delay(100).duration(400)}
                className="flex-1 bg-white/95 rounded-xl p-4"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                <Text className="text-gray-500 text-xs font-medium mb-1">
                  Total Policies
                </Text>
                <Text className="text-2xl font-bold text-gray-900">
                  {totalPolicies}
                </Text>
              </Animated.View>
              <Animated.View
                entering={FadeInUp.delay(200).duration(400)}
                className="flex-1 bg-white/95 rounded-xl p-4"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                <Text className="text-gray-500 text-xs font-medium mb-1">
                  Active
                </Text>
                <Text className="text-2xl font-bold text-green-600">
                  {activePolicies}
                </Text>
              </Animated.View>
            </View>

            {/* Search Bar */}
            <Animated.View entering={FadeInUp.delay(300).duration(400)}>
              <View className="bg-white rounded-xl px-4 py-3 flex-row items-center">
                <FontAwesome name="search" size={16} color="#9CA3AF" />
                <TextInput
                  className="flex-1 ml-3 text-gray-900"
                  placeholder="Search policies..."
                  placeholderTextColor="#9CA3AF"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  style={{ fontSize: 14 }}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery("")}>
                    <FontAwesome name="times-circle" size={16} color="#9CA3AF" />
                  </TouchableOpacity>
                )}
              </View>
            </Animated.View>

            {/* Filter Chips */}
            <Animated.View
              entering={FadeInUp.delay(400).duration(400)}
              className="flex-row gap-2 mt-4"
            >
              {(["all", "car", "home"] as const).map((filter) => (
                <TouchableOpacity
                  key={filter}
                  className={`px-4 py-2 rounded-full ${
                    selectedFilter === filter
                      ? "bg-indigo-600"
                      : "bg-white"
                  }`}
                  onPress={() => setSelectedFilter(filter)}
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: selectedFilter === filter ? 0.2 : 0.05,
                    shadowRadius: 2,
                    elevation: selectedFilter === filter ? 3 : 1,
                  }}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      selectedFilter === filter
                        ? "text-white"
                        : "text-gray-700"
                    }`}
                  >
                    {filter === "all"
                      ? "All"
                      : filter === "car"
                      ? "Car"
                      : "Home"}
                  </Text>
                </TouchableOpacity>
              ))}
            </Animated.View>
          </Animated.View>

          {/* Policy Cards Section */}
          <View className="px-6">
            {filteredPolicies.length === 0 ? (
              <Animated.View
                entering={FadeInUp.delay(500).duration(400)}
                className="bg-white rounded-2xl p-8 items-center"
              >
                <FontAwesome name="file-text-o" size={48} color="#D1D5DB" />
                <Text className="text-gray-500 text-base font-medium mt-4">
                  No policies found
                </Text>
                <Text className="text-gray-400 text-sm text-center mt-2">
                  Try adjusting your search or filters
                </Text>
              </Animated.View>
            ) : (
              filteredPolicies.map((policy, index) => (
                <Animated.View
                  key={policy.id}
                  entering={FadeInUp.delay(500 + index * 100).duration(400)}
                  className="mb-3"
                >
                  <TouchableOpacity
                    className="bg-white rounded-xl p-4"
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 1 },
                      shadowOpacity: 0.08,
                      shadowRadius: 4,
                      elevation: 2,
                    }}
                    onPress={() => {
                      if (policy.type === "Car Insurance") {
                        navigation.navigate("PolicyDetail", { policy });
                      } else if (policy.type === "Home Insurance") {
                        navigation.navigate("HomeInsurancePolicyDetail", {
                          policy,
                        });
                      }
                    }}
                    activeOpacity={0.7}
                  >
                    <View className="flex-row items-start justify-between">
                      {/* Left Section */}
                      <View className="flex-1 flex-row items-start">
                        {/* Icon with colored border */}
                        <View
                          className="w-14 h-14 rounded-xl items-center justify-center mr-3"
                          style={{
                            backgroundColor:
                              policy.type === "Car Insurance"
                                ? "#EEF2FF"
                                : "#FEF3F2",
                            borderWidth: 2,
                            borderColor:
                              policy.type === "Car Insurance"
                                ? "#6366F1"
                                : "#F97316",
                          }}
                        >
                          <FontAwesome
                            name={policy.icon as any}
                            size={20}
                            color={
                              policy.type === "Car Insurance"
                                ? "#6366F1"
                                : "#F97316"
                            }
                          />
                        </View>

                        {/* Policy Info */}
                        <View className="flex-1">
                          <View className="flex-row items-center mb-1">
                            <Text className="text-base font-bold text-gray-900 mr-2">
                              {policy.title}
                            </Text>
                            <View
                              className={`px-2 py-0.5 rounded ${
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
                          <Text className="text-sm text-gray-600 mb-2">
                            {policy.details}
                          </Text>
                          <View className="flex-row items-center gap-4">
                            <View>
                              <Text className="text-xs text-gray-400 mb-0.5">
                                Policy #
                              </Text>
                              <Text className="text-xs font-semibold text-gray-700">
                                {policy.policyNumber}
                              </Text>
                            </View>
                            <View>
                              <Text className="text-xs text-gray-400 mb-0.5">
                                Renews
                              </Text>
                              <Text className="text-xs font-semibold text-gray-700">
                                {formatDate(policy.renewalDate)}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>

                      {/* Right Arrow */}
                      <View className="ml-2 pt-1">
                        <FontAwesome
                          name="chevron-right"
                          size={14}
                          color="#D1D5DB"
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              ))
            )}

            {/* Add Policy Button */}
            <Animated.View entering={FadeInUp.delay(800).duration(400)}>
              <TouchableOpacity
                className="border-2 border-dashed border-indigo-300 rounded-xl py-4 px-4 flex-row items-center justify-center bg-indigo-50/50 mt-2"
                onPress={() => navigation.navigate("GetQuote")}
                activeOpacity={0.7}
              >
                <FontAwesome name="plus-circle" size={18} color="#6366F1" />
                <Text className="text-indigo-600 font-semibold text-sm ml-2">
                  Add New Policy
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
