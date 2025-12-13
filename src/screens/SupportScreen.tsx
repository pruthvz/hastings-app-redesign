import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Linking,
  Image,
  Modal,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export default function SupportScreen() {
  const navigation = useNavigation<any>();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      message: "Hi! I'm your Hastings Direct support assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [messageInput, setMessageInput] = useState("");

  const handleCall = () => {
    Linking.openURL("tel:03333219800");
  };

  const handleChat = () => {
    setIsChatOpen(true);
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    if (message.includes("claim") || message.includes("accident")) {
      return "I can help you with claims! You can submit a new claim through the Claims section or check the status of existing claims. Would you like me to guide you there?";
    } else if (message.includes("policy") || message.includes("insurance")) {
      return "For policy information, you can view all your policies in the 'My Policies' section. I can help you understand your coverage or renewal dates.";
    } else if (message.includes("payment") || message.includes("bill")) {
      return "For payment-related queries, you can manage your payment methods and view payment schedules in your profile settings.";
    } else if (message.includes("renew") || message.includes("renewal")) {
      return "To renew your policy, go to 'My Policies' and select the policy you want to renew. You'll see a 'Renew Policy' option that will guide you through the process.";
    } else if (message.includes("help") || message.includes("support")) {
      return "I'm here to help! You can ask me about claims, policies, payments, renewals, or any other insurance-related questions. For urgent matters, you can call us at 0333 3219800.";
    } else if (message.includes("hello") || message.includes("hi")) {
      return "Hello! I'm your Hastings Direct support assistant. How can I help you today?";
    } else {
      return "Thanks for your message! For complex queries, you might want to speak with one of our agents directly. Would you like me to connect you with a support agent?";
    }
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
      setMessageInput("");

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
    }
  };

  const handleEmergency = () => {
    Linking.openURL("tel:03333219800");
  };

  const quickAnswers = [
    {
      id: "1",
      title: "I've had an accident",
      icon: "car",
      color: "#DC2626",
      bgColor: "#FEF2F2",
      onPress: () => navigation.navigate("NewClaim"),
    },
    {
      id: "2",
      title: "Change my address",
      icon: "map-marker",
      color: "#2563EB",
      bgColor: "#EFF6FF",
      onPress: () => navigation.navigate("Profile"),
    },
    {
      id: "3",
      title: "View my documents",
      icon: "file-text",
      color: "#059669",
      bgColor: "#ECFDF5",
      onPress: () => navigation.navigate("Documents"),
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

          <Text className="text-xl font-bold text-gray-900">Support & Help</Text>

          <View className="w-10" />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Main Support Message */}
          <Animated.View entering={FadeInUp.duration(600)} className="px-6 pt-6 mb-6">
            <Text className="text-3xl font-bold text-gray-900 mb-2">
              How can we{" "}
              <Text className="text-blue-600">help you today?</Text>
            </Text>
            <Text className="text-base text-gray-600">
              Our UK-based team is here to support you, Monday to Friday, 9am - 5pm.
            </Text>
          </Animated.View>

          {/* Speak to an Agent Section */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-6"
          >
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
              {/* Agent Image Section */}
              <View 
                style={{ 
                  height: 160,
                  backgroundColor: "#DBEAFE",
                  position: "relative",
                }}
              >
                <LinearGradient
                  colors={["#DBEAFE", "#EFF6FF", "#F8FAFC"]}
                  style={{ 
                    position: "absolute", 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    bottom: 0,
                  }}
                />
                {/* Main headphones icon in center */}
                <View 
                  style={{
                    position: "absolute",
                    top: 40,
                    left: 0,
                    right: 0,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <View
                    style={{
                      width: 80,
                      height: 80,
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      borderRadius: 40,
                      alignItems: "center",
                      justifyContent: "center",
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: 3,
                    }}
                  >
                    <FontAwesome name="headphones" size={40} color="#2563EB" />
                  </View>
                </View>
                {/* Small user icon overlay at bottom left */}
                <View 
                  style={{
                    position: "absolute",
                    bottom: 12,
                    left: 12,
                    width: 40,
                    height: 40,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 20,
                    alignItems: "center",
                    justifyContent: "center",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 4,
                    elevation: 4,
                  }}
                >
                  <FontAwesome name="user" size={18} color="#2563EB" />
                </View>
              </View>

              {/* Agent Info */}
              <View className="p-6">
                <Text className="text-2xl font-bold text-gray-900 mb-2">
                  Speak to an agent
                </Text>
                <Text className="text-gray-600 text-base mb-6">
                  Prefer to talk? Give us a call directly.
                </Text>

                {/* Call Button */}
                <TouchableOpacity
                  className="bg-blue-600 rounded-xl py-4 px-6 flex-row items-center justify-center"
                  onPress={handleCall}
                  activeOpacity={0.8}
                  style={{
                    shadowColor: "#2563EB",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 6,
                  }}
                >
                  <FontAwesome name="phone" size={20} color="white" />
                  <Text className="text-white font-semibold text-lg ml-3">
                    Call 0333 3219800
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

          {/* Start Chat Button */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
            className="mx-6 mb-6"
          >
            <TouchableOpacity
              className="bg-blue-50 rounded-xl py-4 px-6 flex-row items-center justify-center border-2 border-blue-200"
              onPress={handleChat}
              activeOpacity={0.8}
            >
              <FontAwesome name="comments" size={20} color="#2563EB" />
              <Text className="text-blue-600 font-semibold text-base ml-3">
                Start Chat
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Quick Answers Section */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-6"
          >
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Quick Answers
            </Text>
            <View className="space-y-3">
              {quickAnswers.map((answer, index) => (
                <Animated.View
                  key={answer.id}
                  entering={FadeInRight.delay(500 + index * 100).duration(400)}
                >
                  <TouchableOpacity
                    className="bg-white rounded-xl p-4 flex-row items-center justify-between"
                    onPress={answer.onPress}
                    activeOpacity={0.7}
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 8,
                      elevation: 3,
                    }}
                  >
                    <View className="flex-row items-center flex-1">
                      <View
                        className="w-12 h-12 rounded-full items-center justify-center mr-4"
                        style={{ backgroundColor: answer.bgColor }}
                      >
                        <FontAwesome
                          name={answer.icon as any}
                          size={20}
                          color={answer.color}
                        />
                      </View>
                      <Text className="text-gray-900 font-semibold text-base flex-1">
                        {answer.title}
                      </Text>
                    </View>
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

          {/* Emergency Section */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
            className="mx-6 mb-6"
          >
            <View
              className="bg-white rounded-2xl p-6 border-2 border-red-200"
              style={{
                shadowColor: "#DC2626",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
              }}
            >
              <View className="flex-row items-start mb-4">
                <View className="w-12 h-12 bg-red-600 rounded-full items-center justify-center mr-4">
                  <FontAwesome name="exclamation" size={20} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-xl font-bold text-gray-900 mb-1">
                    Emergency?
                  </Text>
                  <Text className="text-gray-600 text-base">
                    24/7 Roadside Assistance
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                className="bg-red-600 rounded-xl py-4 px-6 flex-row items-center justify-center"
                onPress={handleEmergency}
                activeOpacity={0.8}
                style={{
                  shadowColor: "#DC2626",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 6,
                }}
              >
                <FontAwesome name="phone" size={18} color="white" />
                <Text className="text-white font-semibold text-base ml-2">
                  Get Help
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Chat Modal */}
      <Modal visible={isChatOpen} animationType="slide" transparent={true}>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl" style={{ height: "70%" }}>
            {/* Chat Header */}
            <View
              className="px-6 py-4 flex-row items-center justify-between rounded-t-3xl"
              style={{ backgroundColor: "#2563EB" }}
            >
              <View className="flex-row items-center">
                <View className="w-8 h-8 bg-white/20 rounded-full items-center justify-center mr-3">
                  <FontAwesome name="headphones" size={16} color="white" />
                </View>
                <View>
                  <Text className="text-white font-semibold text-lg">
                    Live Chat
                  </Text>
                  <Text className="text-white/70 text-sm">
                    Hastings Support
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
