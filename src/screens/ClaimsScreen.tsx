import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  ScrollView,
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
const mockClaims = [
  {
    id: "1",
    title: "Accident Damage - Tesla Model 3",
    claimNumber: "CLM-2024-7890123",
    date: "28 Apr 2024",
    status: "reviewing",
    type: "car",
    description: "Minor collision damage to front bumper",
  },
  {
    id: "2",
    title: "Windscreen Repair - Tesla Model 3",
    claimNumber: "CLM-2023-6543210",
    date: "15 Jan 2024",
    status: "completed",
    type: "car",
    description: "Windscreen replacement due to crack",
  },
  {
    id: "3",
    title: "Water Damage - 42 Maple Street",
    claimNumber: "CLM-2023-9876543",
    date: "03 Dec 2023",
    status: "approved",
    type: "home",
    description: "Kitchen ceiling water damage from burst pipe",
  },
  {
    id: "4",
    title: "Theft - Home Contents",
    claimNumber: "CLM-2023-4561237",
    date: "22 Sep 2023",
    status: "completed",
    type: "home",
    description: "Stolen laptop and jewelry",
  },
];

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

const getTypeIcon = (type: string) => {
  switch (type) {
    case "car":
      return "car";
    case "home":
      return "home";
    case "travel":
      return "plane";
    case "pet":
      return "heart";
    default:
      return "file-text";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "car":
      return "#2563EB"; // Blue
    case "home":
      return "#DC2626"; // Red
    case "travel":
      return "#7C3AED"; // Purple
    case "pet":
      return "#059669"; // Green
    default:
      return "#6B7280"; // Gray
  }
};

interface ClaimCardProps {
  claim: any;
  onPress: () => void;
}

const ClaimCard = ({ claim, onPress }: ClaimCardProps) => {
  const statusColor = getStatusColor(claim.status);
  const statusBgColor = getStatusBgColor(claim.status);
  const statusLabel = getStatusLabel(claim.status);
  const typeIcon = getTypeIcon(claim.type);
  const typeColor = getTypeColor(claim.type);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 mx-6 mb-4"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 6,
      }}
      activeOpacity={0.7}
    >
      <View className="flex-row items-start justify-between mb-4">
        <View className="flex-1">
          <View className="flex-row items-center mb-2">
            <View
              className="w-10 h-10 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: typeColor + "20" }}
            >
              <FontAwesome name={typeIcon as any} size={18} color={typeColor} />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-semibold text-gray-900">
                {claim.title}
              </Text>
              <Text className="text-sm text-gray-500">{claim.claimNumber}</Text>
            </View>
          </View>
        </View>

        <View
          className="px-3 py-1 rounded-full"
          style={{ backgroundColor: statusBgColor }}
        >
          <Text className="text-sm font-medium" style={{ color: statusColor }}>
            {statusLabel}
          </Text>
        </View>
      </View>

      <View className="border-t border-gray-100 pt-4">
        <Text className="text-gray-600 mb-3">{claim.description}</Text>
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-sm text-gray-500">Date Submitted</Text>
            <Text className="text-base font-medium text-gray-900">
              {claim.date}
            </Text>
          </View>
          <FontAwesome name="chevron-right" size={16} color="#9CA3AF" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const ClaimsScreen = () => {
  const navigation = useNavigation<any>();
  const [refreshing, setRefreshing] = useState(false);
  const [filterType, setFilterType] = useState<string | null>(null);

  // Animation values for organic shape
  const rotation = useSharedValue(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scaleX = useSharedValue(1.2);
  const scaleY = useSharedValue(0.8);

  useEffect(() => {
    // Gentle swaying motion (subtle tilt)
    rotation.value = withRepeat(
      withSequence(
        withTiming(4, { duration: 12000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-4, { duration: 12000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Very subtle horizontal motion
    translateX.value = withRepeat(
      withSequence(
        withTiming(8, { duration: 10000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-8, { duration: 10000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Minimal vertical drift
    translateY.value = withRepeat(
      withSequence(
        withTiming(6, { duration: 14000, easing: Easing.inOut(Easing.quad) }),
        withTiming(-6, { duration: 14000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );

    // Very gentle scale changes
    scaleX.value = withRepeat(
      withSequence(
        withTiming(1.22, {
          duration: 11000,
          easing: Easing.inOut(Easing.cubic),
        }),
        withTiming(1.18, {
          duration: 11000,
          easing: Easing.inOut(Easing.cubic),
        })
      ),
      -1,
      true
    );

    scaleY.value = withRepeat(
      withSequence(
        withTiming(0.82, {
          duration: 9000,
          easing: Easing.inOut(Easing.cubic),
        }),
        withTiming(0.78, { duration: 9000, easing: Easing.inOut(Easing.cubic) })
      ),
      -1,
      true
    );
  }, []);

  const animatedShapeStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotate: `${rotation.value}deg` },
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scaleX: scaleX.value },
        { scaleY: scaleY.value },
      ],
    };
  });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const filteredClaims = filterType
    ? mockClaims.filter((claim) => claim.status === filterType)
    : mockClaims;

  const handleClaimPress = (claim: any) => {
    navigation.navigate("ClaimDetail", { id: claim.id, title: claim.title });
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)}>
      <ClaimCard claim={item} onPress={() => handleClaimPress(item)} />
    </Animated.View>
  );

  const filters = [
    { id: null, label: "All Claims" },
    { id: "reviewing", label: "Under Review" },
    { id: "approved", label: "Approved" },
    { id: "completed", label: "Completed" },
  ];

  const getClaimStats = () => {
    const total = mockClaims.length;
    const active = mockClaims.filter((claim) =>
      [
        "submitted",
        "reviewing",
        "more_info",
        "approved",
        "processing",
      ].includes(claim.status)
    ).length;
    const completed = mockClaims.filter((claim) =>
      ["completed"].includes(claim.status)
    ).length;

    return { total, active, completed };
  };

  const stats = getClaimStats();

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Subtle gradient overlay */}
      <LinearGradient
        colors={["#f8fafc", "#f1f5f9", "#e2e8f0"]}
        className="absolute inset-0"
      />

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

      <SafeAreaView className="flex-1">
        <FlatList
          data={filteredClaims}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#2563EB"
            />
          }
          ListHeaderComponent={
            <>
              {/* Header */}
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

                {/* Header with readable background */}
                <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-3xl font-light text-gray-900 mb-2">
                        My Claims
                      </Text>
                      <Text className="text-base text-gray-500">
                        Track and manage your insurance claims
                      </Text>
                    </View>
                    <TouchableOpacity
                      className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center"
                      onPress={() => navigation.navigate("Support")}
                    >
                      <FontAwesome
                        name="headphones"
                        size={20}
                        color="#6B7280"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>

              {/* Stats Overview */}
              <Animated.View
                entering={FadeInUp.delay(200).duration(600)}
                className="mx-6 mb-8"
              >
                <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
                  <Text className="text-xl font-light text-gray-900">
                    Claims Overview
                  </Text>
                </View>

                <View className="flex-row space-x-3">
                  <View
                    className="flex-1 bg-white/95 backdrop-blur-sm rounded-xl p-4"
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 12,
                      elevation: 4,
                    }}
                  >
                    <Text className="text-2xl font-semibold text-gray-900">
                      {stats.total}
                    </Text>
                    <Text className="text-gray-500 text-sm">Total Claims</Text>
                  </View>

                  <View
                    className="flex-1 bg-white/95 backdrop-blur-sm rounded-xl p-4"
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 12,
                      elevation: 4,
                    }}
                  >
                    <Text className="text-2xl font-semibold text-blue-600">
                      {stats.active}
                    </Text>
                    <Text className="text-gray-500 text-sm">Active</Text>
                  </View>

                  <View
                    className="flex-1 bg-white/95 backdrop-blur-sm rounded-xl p-4"
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 12,
                      elevation: 4,
                    }}
                  >
                    <Text className="text-2xl font-semibold text-green-600">
                      {stats.completed}
                    </Text>
                    <Text className="text-gray-500 text-sm">Completed</Text>
                  </View>
                </View>
              </Animated.View>

              {/* Filters */}
              <Animated.View
                entering={FadeInUp.delay(300).duration(600)}
                className="px-6 mb-6"
              >
                <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
                  <Text className="text-xl font-light text-gray-900">
                    Filter Claims
                  </Text>
                </View>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingRight: 24 }}
                >
                  {filters.map((filter) => (
                    <TouchableOpacity
                      key={filter.id || "all"}
                      className={`px-4 py-3 rounded-xl mr-3 ${
                        filter.id === filterType
                          ? "bg-blue-600"
                          : "bg-white/95 backdrop-blur-sm border border-gray-200"
                      }`}
                      style={{
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: filter.id === filterType ? 0.2 : 0.05,
                        shadowRadius: 8,
                        elevation: filter.id === filterType ? 6 : 2,
                      }}
                      onPress={() => setFilterType(filter.id)}
                    >
                      <Text
                        className={`font-medium ${
                          filter.id === filterType
                            ? "text-white"
                            : "text-gray-700"
                        }`}
                      >
                        {filter.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </Animated.View>

              {/* Claims Count */}
              <Animated.View
                entering={FadeInUp.delay(400).duration(600)}
                className="px-6 mb-4"
              >
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-600 font-medium">
                    {filteredClaims.length}{" "}
                    {filteredClaims.length === 1 ? "claim" : "claims"}
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-blue-600 font-medium">
                      Sort by: Recent
                    </Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </>
          }
          ListEmptyComponent={
            <Animated.View
              entering={FadeInUp.delay(500).duration(600)}
              className="mx-6 mt-8"
            >
              <View
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 items-center"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.1,
                  shadowRadius: 20,
                  elevation: 6,
                }}
              >
                <View className="w-16 h-16 bg-gray-100 rounded-full items-center justify-center mb-4">
                  <FontAwesome name="file-text" size={24} color="#6B7280" />
                </View>
                <Text className="text-xl font-semibold text-gray-900 mb-2">
                  No Claims Found
                </Text>
                <Text className="text-gray-500 text-center mb-6">
                  You don't have any claims matching the selected filter.
                </Text>
                <TouchableOpacity
                  className="bg-blue-600 px-6 py-3 rounded-xl"
                  onPress={() => setFilterType(null)}
                >
                  <Text className="text-white font-medium">
                    Show All Claims
                  </Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          }
        />

        {/* Floating New Claim Button */}
        <TouchableOpacity
          className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center"
          style={{
            shadowColor: "#2563EB",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 8,
          }}
          onPress={() => navigation.navigate("NewClaim")}
        >
          <FontAwesome name="plus" size={20} color="white" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default ClaimsScreen;
