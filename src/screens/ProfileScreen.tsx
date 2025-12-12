import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Image,
  StatusBar,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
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

// Mock user data
const userData = {
  name: "Sarah Johnson",
  email: "sarah.johnson@example.com",
  phone: "+44 7123 456789",
  address: "42 Maple Street, London, SW1A 1AA",
  dateOfBirth: "12 May 1985",
  memberSince: "June 2021",
};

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

interface InfoItemProps {
  icon: React.ComponentProps<typeof FontAwesome>["name"];
  label: string;
  value: string;
  iconColor: string;
}

const InfoItem = ({ icon, label, value, iconColor }: InfoItemProps) => (
  <View className="flex-row items-center p-4 border-b border-gray-100 last:border-b-0">
    <View
      className="w-10 h-10 rounded-full items-center justify-center mr-4"
      style={{ backgroundColor: iconColor + "20" }}
    >
      <FontAwesome name={icon} size={18} color={iconColor} />
    </View>
    <View className="flex-1">
      <Text className="text-sm text-gray-500 mb-1">{label}</Text>
      <Text className="text-base font-medium text-gray-900">{value}</Text>
    </View>
  </View>
);

interface SettingsItemProps {
  icon: React.ComponentProps<typeof FontAwesome>["name"];
  title: string;
  subtitle?: string;
  iconColor: string;
  rightElement?: React.ReactNode;
  onPress?: () => void;
  showChevron?: boolean;
}

const SettingsItem = ({
  icon,
  title,
  subtitle,
  iconColor,
  rightElement,
  onPress,
  showChevron = true,
}: SettingsItemProps) => (
  <TouchableOpacity
    className="flex-row items-center p-4 border-b border-gray-100 last:border-b-0"
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View
      className="w-10 h-10 rounded-full items-center justify-center mr-4"
      style={{ backgroundColor: iconColor + "20" }}
    >
      <FontAwesome name={icon} size={18} color={iconColor} />
    </View>
    <View className="flex-1">
      <Text className="text-base font-medium text-gray-900">{title}</Text>
      {subtitle && (
        <Text className="text-sm text-gray-500 mt-1">{subtitle}</Text>
      )}
    </View>
    {rightElement ||
      (showChevron && (
        <FontAwesome name="chevron-right" size={16} color="#9CA3AF" />
      ))}
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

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
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    // Gentle swaying motion
    rotation.value = withRepeat(
      withSequence(
        withTiming(5, { duration: 15000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-5, { duration: 15000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Horizontal drift
    translateX.value = withRepeat(
      withSequence(
        withTiming(10, { duration: 18000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-10, { duration: 18000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Vertical float
    translateY.value = withRepeat(
      withSequence(
        withTiming(12, { duration: 20000, easing: Easing.inOut(Easing.quad) }),
        withTiming(-12, { duration: 20000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );

    // Breathing scale
    scale.value = withRepeat(
      withSequence(
        withTiming(1.03, { duration: 8000, easing: Easing.inOut(Easing.quad) }),
        withTiming(0.97, { duration: 8000, easing: Easing.inOut(Easing.quad) })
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
        { scaleX: scale.value * 1.2 },
        { scaleY: scale.value * 0.8 },
      ],
    };
  });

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

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to permanently delete your account? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Account Deleted",
              "Your account has been scheduled for deletion."
            );
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: "destructive", onPress: () => {} },
    ]);
  };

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

            {/* Profile Header Card */}
            <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg items-center">
              <View className="w-20 h-20 bg-blue-100 rounded-full items-center justify-center mb-4 border-2 border-blue-200">
                <Text className="text-blue-600 text-2xl font-bold">
                  {userData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </Text>
              </View>

              <Text className="text-2xl font-semibold text-gray-900 mb-2">
                {userData.name}
              </Text>

              <Text className="text-gray-500 mb-4">
                Member since {userData.memberSince}
              </Text>

              <TouchableOpacity
                className="bg-blue-600 px-6 py-3 rounded-xl flex-row items-center"
                style={{
                  shadowColor: "#2563EB",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 6,
                  elevation: 4,
                }}
              >
                <FontAwesome name="edit" size={16} color="white" />
                <Text className="text-white font-semibold ml-2">
                  Edit Profile
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Personal Information */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Personal Information
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <InfoItem
                icon="envelope"
                label="Email Address"
                value={userData.email}
                iconColor="#2563EB"
              />
              <InfoItem
                icon="phone"
                label="Phone Number"
                value={userData.phone}
                iconColor="#059669"
              />
              <InfoItem
                icon="map-marker"
                label="Home Address"
                value={userData.address}
                iconColor="#DC2626"
              />
              <InfoItem
                icon="calendar"
                label="Date of Birth"
                value={userData.dateOfBirth}
                iconColor="#7C3AED"
              />
            </View>
          </Animated.View>

          {/* Settings */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Settings & Preferences
              </Text>
            </View>

            <View
              className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 24,
                elevation: 8,
              }}
            >
              <SettingsItem
                icon="shield"
                title="Privacy & Security"
                subtitle="Manage your data & security preferences"
                iconColor="#2563EB"
                onPress={() => {}}
              />
              <SettingsItem
                icon="bell"
                title="Push Notifications"
                subtitle={notificationsEnabled ? "Enabled" : "Disabled"}
                iconColor="#F59E0B"
                rightElement={
                  <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{ false: "#E5E7EB", true: "#DBEAFE" }}
                    thumbColor={notificationsEnabled ? "#2563EB" : "#9CA3AF"}
                  />
                }
                showChevron={false}
              />
              <SettingsItem
                icon="credit-card"
                title="Payment Methods"
                subtitle="Manage your payment options"
                iconColor="#059669"
                onPress={() => {}}
              />
              <SettingsItem
                icon="moon-o"
                title="Dark Mode"
                subtitle={isDarkMode ? "Enabled" : "Disabled"}
                iconColor="#6366F1"
                rightElement={
                  <Switch
                    value={isDarkMode}
                    onValueChange={setIsDarkMode}
                    trackColor={{ false: "#E5E7EB", true: "#DBEAFE" }}
                    thumbColor={isDarkMode ? "#6366F1" : "#9CA3AF"}
                  />
                }
                showChevron={false}
              />
              <SettingsItem
                icon="globe"
                title="Language & Region"
                subtitle="English (UK)"
                iconColor="#7C3AED"
                onPress={() => {}}
              />
            </View>
          </Animated.View>

          {/* Help & Support */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="bg-white px-4 py-2 mb-4 self-start rounded-lg">
              <Text className="text-xl font-light text-gray-900">
                Help & Support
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
              <View className="items-center mb-4">
                <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mb-3">
                  <FontAwesome
                    name="question-circle"
                    size={24}
                    color="#2563EB"
                  />
                </View>
                <Text className="text-lg font-semibold text-gray-900 mb-2">
                  Need Help?
                </Text>
                <Text className="text-gray-600 text-center">
                  Our customer service team is here to assist you with any
                  questions.
                </Text>
              </View>

              <View className="flex-row space-x-3">
                <TouchableOpacity
                  className="flex-1 bg-blue-600 rounded-xl p-4 flex-row items-center justify-center"
                  onPress={() => navigation.navigate("Support")}
                  style={{
                    shadowColor: "#2563EB",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 6,
                    elevation: 4,
                  }}
                >
                  <FontAwesome name="comments" size={16} color="white" />
                  <Text className="text-white font-medium ml-2">Live Chat</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-1 bg-green-600 rounded-xl p-4 flex-row items-center justify-center"
                  style={{
                    shadowColor: "#059669",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 6,
                    elevation: 4,
                  }}
                >
                  <FontAwesome name="phone" size={16} color="white" />
                  <Text className="text-white font-medium ml-2">Call Us</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

          {/* Account Actions */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-8"
          >
            <View className="space-y-3">
              <TouchableOpacity
                className="bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-4 flex-row items-center justify-center"
                onPress={handleLogout}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 3,
                  elevation: 2,
                }}
              >
                <FontAwesome name="sign-out" size={18} color="#6B7280" />
                <Text className="text-gray-700 font-medium text-base ml-3">
                  Log Out
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-red-50 border border-red-200 rounded-xl p-4 flex-row items-center justify-center"
                onPress={handleDeleteAccount}
                style={{
                  shadowColor: "#DC2626",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.1,
                  shadowRadius: 3,
                  elevation: 2,
                }}
              >
                <FontAwesome name="trash" size={18} color="#DC2626" />
                <Text className="text-red-600 font-medium text-base ml-3">
                  Delete Account
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Floating Chat Button */}
      <TouchableOpacity
        className="absolute bottom-20 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center"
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
};

export default ProfileScreen;
