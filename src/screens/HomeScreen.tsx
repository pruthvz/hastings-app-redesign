import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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

interface HomeScreenProps {
  navigation: any;
}

interface QuickAction {
  id: string;
  title: string;
  iconName: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
  route: string;
}

interface PolicyDetails {
  id: string;
  type: string;
  number: string;
  holder: string;
  address: string;
  drivers: string[];
  vehicle: {
    make: string;
    model: string;
    year: number;
    registration: string;
    use: string;
    annualMileage: number;
  };
  coverType: string;
  coverAmount: string;
  noClaimsDiscount: number;
  paymentType: string;
  nextPayment: string;
  startDate: string;
  expiryDate: string;
  status: string;
  premium: number;
  title: string;
  policyNumber: string;
  cover: string;
  add_ons: string[];
  documents: { id: string; name: string; date: string }[];
}

// Chat message interface
interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
}

// Simple chat bot responses
const getBotResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase();

  if (message.includes("claim") || message.includes("accident")) {
    return "I can help you with claims! You can submit a new claim through the Claims section or check the status of existing claims. Would you like me to guide you there?";
  } else if (message.includes("policy") || message.includes("insurance")) {
    return "For policy information, you can view all your policies in the 'My Policies' section. I can help you understand your coverage or renewal dates.";
  } else if (message.includes("payment") || message.includes("bill")) {
    return "For payment-related queries, you can manage your payment methods and view payment schedules in your profile settings.";
  } else if (message.includes("help") || message.includes("support")) {
    return "I'm here to help! You can ask me about claims, policies, payments, or any other insurance-related questions.";
  } else if (message.includes("hello") || message.includes("hi")) {
    return "Hello! I'm your Hastings Direct assistant. How can I help you today?";
  } else {
    return "Thanks for your message! For complex queries, you might want to contact our support team directly. How else can I assist you?";
  }
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  // Animation values for organic shape
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);

  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      message:
        "Hi! I'm your Hastings Direct assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    // Subtle swaying motion (gentle tilt left and right)
    rotation.value = withRepeat(
      withSequence(
        withTiming(3, { duration: 8000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-3, { duration: 8000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Very gentle breathing scale animation
    scale.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 6000, easing: Easing.inOut(Easing.quad) }),
        withTiming(0.98, { duration: 6000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );

    // Minimal horizontal drift
    translateX.value = withRepeat(
      withSequence(
        withTiming(5, { duration: 12000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-5, { duration: 12000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, []);

  const animatedShapeStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotate: `${rotation.value}deg` },
        { scaleX: scale.value * 1.2 },
        { scaleY: scale.value * 0.8 },
        { translateX: translateX.value },
      ],
    };
  });

  const getActionGradient = (actionId: string) => {
    switch (actionId) {
      case "1": // New Claim
        return ["#DC2626", "#B91C1C"];
      case "2": // Policies
        return ["#2563EB", "#1D4ED8"];
      case "3": // Payments
        return ["#059669", "#047857"];
      case "4": // Support
        return ["#7C3AED", "#6D28D9"];
      default:
        return ["#2563EB", "#1D4ED8"];
    }
  };

  const quickActions: QuickAction[] = [
    {
      id: "1",
      title: "New Claim",
      iconName: "exclamation-triangle",
      color: "#FFFFFF",
      route: "NewClaim",
    },
    {
      id: "2",
      title: "Policies",
      iconName: "shield",
      color: "#FFFFFF",
      route: "My Policies",
    },
    {
      id: "3",
      title: "Payments",
      iconName: "credit-card",
      color: "#FFFFFF",
      route: "RenewPolicy",
    },
    {
      id: "4",
      title: "Support",
      iconName: "headphones",
      color: "#FFFFFF",
      route: "Support",
    },
  ];

  const mainPolicy: PolicyDetails = {
    id: "1",
    type: "Car Insurance",
    number: "HD-CAR-2024-001578",
    holder: "Sarah Johnson",
    address: "42 Maple Street, London, SW1A 1AA",
    drivers: [
      "Sarah Johnson (Main)",
      "Mark Johnson (Named)",
      "Emma Johnson (Young)",
    ],
    vehicle: {
      make: "Tesla",
      model: "Model 3",
      year: 2023,
      registration: "SJ23 HDI",
      use: "Social, Domestic & Pleasure + Commuting",
      annualMileage: 12000,
    },
    coverType: "Comprehensive Plus",
    coverAmount: "Up to £50,000",
    noClaimsDiscount: 9,
    paymentType: "Monthly Direct Debit",
    nextPayment: "15th December 2024",
    startDate: "15/12/2023",
    expiryDate: "15/12/2025",
    status: "Active",
    premium: 89.5,
    title: "2023 Tesla Model 3",
    policyNumber: "HD-CAR-2024-001578",
    cover: "Comprehensive Plus",
    add_ons: ["Breakdown Cover", "Legal Protection", "Courtesy Car"],
    documents: [
      { id: "1", name: "Policy Document", date: "15/12/2023" },
      { id: "2", name: "Insurance Certificate", date: "15/12/2023" },
      { id: "3", name: "Payment Schedule", date: "15/12/2023" },
    ],
  };

  const sendMessage = () => {
    if (messageInput.trim()) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        message: messageInput.trim(),
        isUser: true,
        timestamp: new Date(),
      };

      setChatMessages((prev) => [...prev, userMessage]);

      // Simulate bot response after a short delay
      setTimeout(() => {
        const botResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          message: getBotResponse(messageInput.trim()),
          isUser: false,
          timestamp: new Date(),
        };
        setChatMessages((prev) => [...prev, botResponse]);
      }, 1000);

      setMessageInput("");
    }
  };

  return (
    <View className="flex-1 bg-white">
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
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Clean Header */}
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

            {/* Welcome Message with readable background */}
            <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <Text className="text-lg text-gray-600 font-medium mb-2">
                Good afternoon,
              </Text>
              <Text className="text-4xl font-light text-gray-900 mb-3">
                {mainPolicy.holder}
              </Text>
              <Text className="text-base text-gray-500">
                Welcome back to your insurance dashboard
              </Text>
            </View>
          </Animated.View>

          {/* Policy Overview - Single Clean Card */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-8"
          >
            <View className=" bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-2xl font-light text-gray-900">
                Your Policy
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
              {/* Vehicle Info with Professional Status */}
              <View className="mb-6">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-xl font-semibold text-gray-900">
                    {mainPolicy.vehicle.year} {mainPolicy.vehicle.make}{" "}
                    {mainPolicy.vehicle.model}
                  </Text>
                  <View className="bg-blue-100 px-3 py-1 rounded-full">
                    <Text className="text-blue-800 text-sm font-medium">
                      {mainPolicy.vehicle.registration}
                    </Text>
                  </View>
                </View>

                {/* Professional Status Indicator */}
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center bg-green-50 px-3 py-1 rounded-full border border-green-200">
                    <View className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                    <Text className="text-green-700 text-sm font-medium">
                      Active
                    </Text>
                  </View>
                  <Text className="text-gray-600">{mainPolicy.coverType}</Text>
                </View>
              </View>

              {/* Key Stats - Clean Row */}
              <View className="flex-row justify-between py-4 border-t border-gray-100">
                <View className="items-center">
                  <Text className="text-2xl font-light text-gray-900">
                    £{mainPolicy.premium}
                  </Text>
                  <Text className="text-sm text-gray-500 mt-1">Monthly</Text>
                </View>

                <View className="items-center">
                  <Text className="text-2xl font-light text-gray-900">
                    {mainPolicy.noClaimsDiscount}
                  </Text>
                  <Text className="text-sm text-gray-500 mt-1">Years NCB</Text>
                </View>

                <View className="items-center">
                  <Text className="text-2xl font-light text-gray-900">
                    {mainPolicy.drivers.length}
                  </Text>
                  <Text className="text-sm text-gray-500 mt-1">Drivers</Text>
                </View>
              </View>

              {/* Important Date */}
              <View className="pt-4 border-t border-gray-100 mb-6">
                <View className="flex-row justify-between items-center">
                  <View>
                    <Text className="text-sm text-gray-500">Next Payment</Text>
                    <Text className="text-lg font-medium text-gray-900">
                      {mainPolicy.nextPayment}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-sm text-gray-500">Renewal</Text>
                    <Text className="text-lg font-medium text-orange-600">
                      {mainPolicy.expiryDate}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Clean Action Buttons */}
              <View className="pt-4 border-t border-gray-100">
                <Text className="text-sm text-gray-600 font-medium mb-4">
                  Policy Actions
                </Text>
                <View className="space-y-3">
                  <TouchableOpacity
                    className="bg-blue-600 rounded-xl p-4 flex-row items-center justify-between"
                    onPress={() =>
                      navigation.navigate("PolicyDetail", {
                        policy: mainPolicy,
                      })
                    }
                    style={{
                      shadowColor: "#2563EB",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.2,
                      shadowRadius: 6,
                      elevation: 4,
                    }}
                  >
                    <View className="flex-row items-center">
                      <FontAwesome name="eye" size={18} color="white" />
                      <Text className="text-white font-semibold text-base ml-3">
                        View Full Policy Details
                      </Text>
                    </View>
                    <FontAwesome name="chevron-right" size={16} color="white" />
                  </TouchableOpacity>

                  <View className="flex-row space-x-3">
                    <TouchableOpacity
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-4 items-center"
                      onPress={() => navigation.navigate("Documents")}
                      style={{
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.05,
                        shadowRadius: 3,
                        elevation: 2,
                      }}
                    >
                      <FontAwesome name="file-text" size={18} color="#6B7280" />
                      <Text className="text-gray-700 font-medium text-sm mt-2 text-center">
                        Documents
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      className="flex-1 bg-green-50 border border-green-200 rounded-xl p-4 items-center"
                      onPress={() => navigation.navigate("UploadDocuments")}
                      style={{
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.05,
                        shadowRadius: 3,
                        elevation: 2,
                      }}
                    >
                      <FontAwesome name="upload" size={18} color="#059669" />
                      <Text className="text-green-700 font-medium text-sm mt-2 text-center">
                        Upload
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Simple Action Buttons */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-8"
          >
            <View className=" px-4 py-3 mb-4 self-start shadow-sm">
              <Text className="text-2xl font-light text-gray-900">
                Quick Actions
              </Text>
            </View>

            <View className="space-y-3">
              {quickActions.map((action, index) => (
                <Animated.View
                  key={action.id}
                  entering={FadeInRight.delay(500 + index * 100).duration(400)}
                >
                  <TouchableOpacity
                    onPress={() => navigation.navigate(action.route)}
                    className="bg-white/95 backdrop-blur-sm rounded-xl p-4 flex-row items-center"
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
                      className="w-12 h-12 rounded-full items-center justify-center mr-4"
                      style={{
                        backgroundColor: getActionGradient(action.id)[0] + "20",
                      }}
                    >
                      <FontAwesome
                        name={action.iconName}
                        size={20}
                        color={getActionGradient(action.id)[0]}
                      />
                    </View>

                    <Text className="text-lg font-medium text-gray-900 flex-1">
                      {action.title}
                    </Text>

                    <FontAwesome
                      name="chevron-right"
                      size={16}
                      color="#9CA3AF"
                    />
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Floating Chat Button */}
      <TouchableOpacity
        className="absolute bottom-8 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center"
        style={{
          shadowColor: "#2563EB",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        }}
        onPress={() => setIsChatOpen(true)}
      >
        <FontAwesome name="comments" size={20} color="white" />
      </TouchableOpacity>

      {/* Chat Modal */}
      <Modal visible={isChatOpen} animationType="slide" transparent={true}>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl" style={{ height: "70%" }}>
            {/* Chat Header */}
            <View className="bg-blue-600 px-6 py-4 flex-row items-center justify-between rounded-t-3xl">
              <View className="flex-row items-center">
                <View className="w-8 h-8 bg-white/20 rounded-full items-center justify-center mr-3">
                  <FontAwesome name="user-circle" size={16} color="white" />
                </View>
                <View>
                  <Text className="text-white font-semibold text-lg">
                    Live Chat
                  </Text>
                  <Text className="text-blue-100 text-sm">
                    Hastings Assistant
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                className="w-8 h-8 bg-white/20 rounded-full items-center justify-center"
                onPress={() => setIsChatOpen(false)}
              >
                <FontAwesome name="times" size={16} color="white" />
              </TouchableOpacity>
            </View>

            {/* Chat Messages */}
            <ScrollView
              className="flex-1 px-4 py-4"
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
            >
              {chatMessages.map((message) => (
                <View
                  key={message.id}
                  className={`mb-3 ${
                    message.isUser ? "items-end" : "items-start"
                  }`}
                >
                  <View
                    className={`max-w-4/5 p-3 rounded-2xl ${
                      message.isUser
                        ? "bg-blue-600 rounded-br-md"
                        : "bg-gray-100 rounded-bl-md"
                    }`}
                  >
                    <Text
                      className={`text-sm ${
                        message.isUser ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {message.message}
                    </Text>
                  </View>
                  <Text className="text-xs text-gray-500 mt-1 px-2">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* Chat Input */}
            <View className="px-4 py-3 border-t border-gray-200 bg-gray-50">
              <View className="flex-row items-center space-x-3">
                <TextInput
                  className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-gray-900"
                  placeholder="Type your message..."
                  value={messageInput}
                  onChangeText={setMessageInput}
                  onSubmitEditing={sendMessage}
                  returnKeyType="send"
                  style={{ fontSize: 14, maxHeight: 80 }}
                />
                <TouchableOpacity
                  className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center"
                  onPress={sendMessage}
                  disabled={!messageInput.trim()}
                  style={{
                    opacity: messageInput.trim() ? 1 : 0.5,
                  }}
                >
                  <FontAwesome name="send" size={14} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
