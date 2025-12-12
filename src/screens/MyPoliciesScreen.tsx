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
  FadeInRight,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

// Mock data - Only car and home policies
const mockPolicies = [
  {
    id: "1",
    title: "2023 Tesla Model 3",
    policyNumber: "HD-CAR-2024-001578",
    renewal: "15 Dec 2025",
    type: "car",
    status: "active",
    premium: "£89.50/month",
    registrationNumber: "SJ23 HDI",
  },
  {
    id: "2",
    title: "42 Maple Street",
    policyNumber: "HD-HOM-2024-002341",
    renewal: "23 Aug 2025",
    type: "home",
    status: "active",
    premium: "£156.20/month",
    address: "London, SW1A 1AA",
  },
  {
    id: "3",
    title: "2022 BMW X5",
    policyNumber: "HD-CAR-2024-003892",
    renewal: "30 Apr 2025",
    type: "car",
    status: "active",
    premium: "£134.75/month",
    registrationNumber: "BX22 MVF",
  },
];

interface PolicyCardProps {
  policy: any;
  onPress: () => void;
}

const PolicyCard = ({ policy, onPress }: PolicyCardProps) => {
  const getIconName = (type: string) => {
    return type === "car" ? "car" : "home";
  };

  const getIconColor = (type: string) => {
    return type === "car" ? "#2563EB" : "#DC2626";
  };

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
              style={{ backgroundColor: getIconColor(policy.type) + "20" }}
            >
              <FontAwesome
                name={getIconName(policy.type)}
                size={18}
                color={getIconColor(policy.type)}
              />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-semibold text-gray-900">
                {policy.title}
              </Text>
              <Text className="text-sm text-gray-500">
                {policy.type === "car"
                  ? policy.registrationNumber
                  : policy.address}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row items-center bg-green-50 px-3 py-1 rounded-full border border-green-200">
          <View className="w-2 h-2 bg-green-500 rounded-full mr-2" />
          <Text className="text-green-700 text-sm font-medium capitalize">
            {policy.status}
          </Text>
        </View>
      </View>

      <View className="border-t border-gray-100 pt-4">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-sm text-gray-500">Premium</Text>
            <Text className="text-lg font-semibold text-gray-900">
              {policy.premium}
            </Text>
          </View>
          <View className="items-end">
            <Text className="text-sm text-gray-500">Renewal</Text>
            <Text className="text-lg font-medium text-orange-600">
              {policy.renewal}
            </Text>
          </View>
          <FontAwesome name="chevron-right" size={16} color="#9CA3AF" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const MyPoliciesScreen = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const [filterType, setFilterType] = useState<string | null>(null);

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

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const filteredPolicies = filterType
    ? mockPolicies.filter((policy) => policy.type === filterType)
    : mockPolicies;

  const handlePolicyPress = (policy: any) => {
    if (policy.type === "home") {
      (navigation as any).navigate("HomeInsurancePolicyDetail", { policy });
    } else {
      (navigation as any).navigate("PolicyDetail", { policy });
    }
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)}>
      <PolicyCard policy={item} onPress={() => handlePolicyPress(item)} />
    </Animated.View>
  );

  const filters = [
    { id: null, label: "All Policies" },
    { id: "car", label: "Car Insurance" },
    { id: "home", label: "Home Insurance" },
  ];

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
          data={filteredPolicies}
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
                        My Policies
                      </Text>
                      <Text className="text-base text-gray-500">
                        Manage your insurance coverage
                      </Text>
                    </View>
                    <TouchableOpacity
                      className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center"
                      onPress={() => (navigation as any).navigate("Documents")}
                    >
                      <FontAwesome name="folder" size={20} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>

              {/* Filters */}
              <Animated.View
                entering={FadeInUp.delay(200).duration(600)}
                className="px-6 mb-6"
              >
                <View className="bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 mb-6 self-start">
                  <Text className="text-xl font-light text-gray-900">
                    Filter Policies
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

              {/* Policy Count */}
              <Animated.View
                entering={FadeInUp.delay(400).duration(600)}
                className="px-6 mb-4"
              >
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-600 font-medium">
                    {filteredPolicies.length}{" "}
                    {filteredPolicies.length === 1 ? "policy" : "policies"}
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-blue-600 font-medium">
                      Sort by: Renewal Date
                    </Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </>
          }
        />

        {/* Floating Add Button */}
        <TouchableOpacity
          className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center"
          style={{
            shadowColor: "#2563EB",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 8,
          }}
          onPress={() => (navigation as any).navigate("GetQuote")}
        >
          <FontAwesome name="plus" size={20} color="white" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default MyPoliciesScreen;
