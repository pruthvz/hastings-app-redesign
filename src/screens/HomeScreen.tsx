import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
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

interface Policy {
  id: string;
  type: string;
  title: string;
  details: string;
  policyNumber: string;
  renewalDate: string;
  status: "Active" | "Review";
  icon: React.ComponentProps<typeof FontAwesome>["name"];
  iconColor: string;
  bgColor: string;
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
  const userName = "Arthur";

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

  const policies: Policy[] = [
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
      iconColor: "#DC2626",
      bgColor: "#FEF2F2",
    },
    {
      id: "3",
      type: "Pet Insurance",
      title: "Pet Insurance",
      details: "Bella",
      policyNumber: "HD-773821-P",
      renewalDate: "01 Nov 2024",
      status: "Review",
      icon: "paw",
      iconColor: "#059669",
      bgColor: "#ECFDF5",
    },
  ];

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

  const formatDate = (dateString: string) => {
    // Convert "12 Oct 2024" format to "12 Oct 2024" (already formatted)
    return dateString;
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

      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Header Section */}
        <View className="px-6 pt-6 pb-8">
          {/* Header Icons */}
          <View className="flex-row items-center justify-between mb-6">
            {/* Hastings Logo */}
            <View className="w-32 h-10">
              <Image
                source={require("../../assets/hastings.png")}
                style={{ width: "100%", height: "100%", resizeMode: "contain" }}
              />
            </View>

            {/* Phone Icon */}
            <TouchableOpacity
              className="w-12 h-12 bg-white/10 rounded-full items-center justify-center border border-white/20"
              onPress={() => navigation.navigate("Support")}
            >
              <FontAwesome name="phone" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Greeting */}
          <View className="mb-2">
            <Text className="text-white text-4xl font-bold">
              Hello, {userName}
            </Text>
          </View>

          {/* Subtitle */}
          <Text className="text-white/90 text-base">
            Here are your insurance policies
          </Text>
        </View>

        {/* Main Content Area */}
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
        <View className="px-6 pt-6">
          {/* Policy Cards */}
          {policies.map((policy, index) => (
            <Animated.View
              key={policy.id}
              entering={FadeInUp.delay(index * 100).duration(400)}
              className="mb-4"
            >
              <View
                className="bg-white rounded-2xl p-5"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                {/* Policy Header */}
                <View className="flex-row items-center justify-between mb-4">
                  <View className="flex-row items-center flex-1">
                    {/* Icon */}
                    <View
                      className="w-12 h-12 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: policy.bgColor }}
                    >
                      <FontAwesome
                        name={policy.icon as any}
                        size={24}
                        color={policy.iconColor}
                      />
                    </View>

                    {/* Title and Details */}
                    <View className="flex-1">
                      <Text className="text-lg font-bold text-gray-900">
                        {policy.title}
                      </Text>
                      <Text className="text-sm text-gray-600 mt-1">
                        {policy.details}
                      </Text>
                    </View>

                    {/* Status Badge */}
                    <View
                      className={`px-3 py-1 rounded-full ${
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
                </View>

                {/* Policy Number */}
                <View className="mb-3">
                  <Text className="text-xs text-gray-500 mb-1">
                    Policy Number
                  </Text>
                  <Text className="text-base font-bold text-gray-900">
                    {policy.policyNumber}
                  </Text>
                </View>

                {/* Renewal Date */}
                <View className="mb-4">
                  <Text className="text-xs text-gray-500 mb-1">
                    RENEWAL DATE
                  </Text>
                  <Text className="text-base font-bold text-gray-900">
                    {formatDate(policy.renewalDate)}
                  </Text>
                </View>

                {/* Manage Policy Button */}
                <TouchableOpacity
                  className={`rounded-xl py-4 px-4 flex-row items-center justify-between ${
                    policy.status === "Review"
                      ? "bg-white border-2"
                      : ""
                  }`}
                  style={
                    policy.status === "Review"
                      ? { borderColor: policy.iconColor }
                      : policy.type === "Car Insurance"
                      ? { backgroundColor: "#2563EB" }
                      : policy.type === "Home Insurance"
                      ? { backgroundColor: "#DC2626" }
                      : { backgroundColor: "#059669" }
                  }
                  onPress={() => {
                    if (policy.type === "Car Insurance") {
                      navigation.navigate("PolicyDetail", { policy });
                    } else if (policy.type === "Home Insurance") {
                      navigation.navigate("HomeInsurancePolicyDetail", {
                        policy,
                      });
                    } else {
                      navigation.navigate("My Policies");
                    }
                  }}
                  activeOpacity={0.8}
                >
                  <Text
                    className={`font-semibold text-base ${
                      policy.status === "Review"
                        ? ""
                        : "text-white"
                    }`}
                    style={
                      policy.status === "Review"
                        ? { color: policy.iconColor }
                        : undefined
                    }
                  >
                    {policy.status === "Review" ? "Check Status" : "Manage Policy"}
                  </Text>
                  <FontAwesome
                    name="chevron-right"
                    size={16}
                    color={
                      policy.status === "Review"
                        ? policy.iconColor
                        : "#FFFFFF"
                    }
                  />
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))}

          {/* Add Another Policy Button */}
          <Animated.View entering={FadeInUp.delay(400).duration(400)}>
            <TouchableOpacity
              className="border-2 border-dashed rounded-2xl py-5 px-5 flex-row items-center justify-center"
              style={{
                borderColor: "#E5E7EB",
                backgroundColor: "#F9FAFB",
              }}
              onPress={() => navigation.navigate("My Policies")}
              activeOpacity={0.7}
            >
              <FontAwesome name="plus" size={20} color="#6B7280" />
              <Text className="text-gray-600 font-semibold text-base ml-2">
                Add another policy
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
        </ScrollView>
      </SafeAreaView>

      {/* Floating Chat Button */}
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
        onPress={() => setIsChatOpen(true)}
      >
        <FontAwesome name="comments" size={20} color="white" />
      </TouchableOpacity>

      {/* Chat Modal */}
      <Modal visible={isChatOpen} animationType="slide" transparent={true}>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl" style={{ height: "70%" }}>
            {/* Chat Header */}
            <View
              className="px-6 py-4 flex-row items-center justify-between rounded-t-3xl"
              style={{ backgroundColor: "#041938" }}
            >
              <View className="flex-row items-center">
                <View className="w-8 h-8 bg-white/20 rounded-full items-center justify-center mr-3">
                  <FontAwesome name="user-circle" size={16} color="white" />
                </View>
                <View>
                  <Text className="text-white font-semibold text-lg">
                    Live Chat
                  </Text>
                  <Text className="text-white/70 text-sm">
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
                      message.isUser ? "rounded-br-md" : "bg-gray-100 rounded-bl-md"
                    }`}
                    style={
                      message.isUser
                        ? { backgroundColor: "#2563EB" }
                        : undefined
                    }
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
                  className="w-10 h-10 rounded-full items-center justify-center"
                  style={{
                    backgroundColor: "#2563EB",
                    opacity: messageInput.trim() ? 1 : 0.5,
                  }}
                  onPress={sendMessage}
                  disabled={!messageInput.trim()}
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
