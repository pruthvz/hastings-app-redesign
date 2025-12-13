import React, { useState, useRef } from "react";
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
  Linking,
  PanResponder,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";
import { useTextSize } from "../context/TextSizeContext";
import { useScaledFontSize } from "../hooks/useScaledFontSize";

// Mock user data
const userData = {
  name: "Arthur Dent",
  email: "arthur.dent@example.com",
  phone: "+44 7123 456789",
  address: "42 Maple Street, London, SW1A 1AA",
  dateOfBirth: "12 May 1985",
  policyNumber: "8842-192",
};

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { textSize, setTextSize, getFontSize } = useTextSize();
  const fontSize = useScaledFontSize();
  const sliderRef = useRef<View>(null);
  const [sliderWidth, setSliderWidth] = useState(200);
  const [isDragging, setIsDragging] = useState(false);
  
  // Settings states
  const [policyReminders, setPolicyReminders] = useState(true);
  const [emailDocuments, setEmailDocuments] = useState(false);
  const [highContrastMode, setHighContrastMode] = useState(true);
  const [useFaceID, setUseFaceID] = useState(false);
  
  // Edit modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Personal info state
  const [personalInfo, setPersonalInfo] = useState(userData);
  const [editForm, setEditForm] = useState(personalInfo);

  const handleEditProfile = () => {
    setEditForm(personalInfo);
    setIsEditModalOpen(true);
  };

  const handleEditField = (field: string, currentValue: string) => {
    setEditForm(personalInfo);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    setPersonalInfo(editForm);
    Alert.alert("Success", "Your information has been updated.");
    setIsEditModalOpen(false);
  };

  const handleCall = () => {
    Linking.openURL("tel:03333219800");
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: "destructive", onPress: () => {} },
    ]);
  };

  const getTextSizeLabel = () => {
    if (textSize < 0.33) return "Small";
    if (textSize < 0.66) return "Medium";
    return "Large";
  };

  // Handle slider value update
  const updateSliderValue = (locationX: number) => {
    const newValue = Math.max(0, Math.min(1, locationX / sliderWidth));
    setTextSize(newValue);
  };

  // PanResponder for slider drag
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        setIsDragging(true);
      },
      onPanResponderMove: (evt) => {
        updateSliderValue(evt.nativeEvent.locationX);
      },
      onPanResponderRelease: () => {
        setIsDragging(false);
      },
      onPanResponderTerminate: () => {
        setIsDragging(false);
      },
    })
  ).current;

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Top Navigation Bar */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="flex-row items-center"
          >
            <FontAwesome name="arrow-left" size={18} color="#2563EB" />
            <Text 
              className="text-blue-600 font-medium ml-2"
              style={{ fontSize: fontSize.base }}
            >
              Back
            </Text>
          </TouchableOpacity>

          <Text 
            className="text-2xl font-bold text-gray-900"
            style={{ fontSize: fontSize['2xl'] }}
          >
            App Settings
          </Text>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text 
              className="text-blue-600 font-medium"
              style={{ fontSize: fontSize.base }}
            >
              Close
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Profile Section */}
          <Animated.View entering={FadeInUp.duration(600)} className="mx-6 mt-6 mb-6">
            <View
              className="bg-blue-50 rounded-2xl p-6"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
              }}
            >
              {/* Profile Picture */}
              <View className="items-center mb-4">
                <View className="relative">
                  <View className="w-24 h-24 bg-blue-200 rounded-full items-center justify-center border-4 border-white">
                    <Text 
                      className="text-blue-700 font-bold"
                      style={{ fontSize: fontSize['3xl'] }}
                    >
                      {personalInfo.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </Text>
                  </View>
                  <TouchableOpacity
                    className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full items-center justify-center border-2 border-white"
                    onPress={handleEditProfile}
                  >
                    <FontAwesome name="camera" size={12} color="white" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Name and Policy Number */}
              <View className="items-center mb-4">
                <Text 
                  className="text-2xl font-bold text-gray-900 mb-1"
                  style={{ fontSize: fontSize['2xl'] }}
                >
                  {personalInfo.name}
                </Text>
                <Text 
                  className="text-gray-600"
                  style={{ fontSize: fontSize.base }}
                >
                  Policy #{personalInfo.policyNumber}
                </Text>
              </View>

              {/* Edit Profile Button */}
              <TouchableOpacity
                className="border-2 border-blue-600 rounded-xl py-3 px-6 items-center"
                onPress={handleEditProfile}
                activeOpacity={0.8}
              >
                <Text 
                  className="text-blue-600 font-semibold"
                  style={{ fontSize: fontSize.base }}
                >
                  Edit Profile
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Personal Information Section */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="mx-6 mb-6"
          >
            <Text 
              className="text-lg font-bold text-gray-900 mb-4"
              style={{ fontSize: fontSize.lg }}
            >
              Personal Information
            </Text>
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
              {/* Email */}
              <TouchableOpacity
                className="flex-row items-center justify-between p-4 border-b border-gray-100"
                onPress={() => handleEditField("email", personalInfo.email)}
              >
                <View className="flex-1">
                  <Text 
                    className="text-gray-500 mb-1"
                    style={{ fontSize: fontSize.sm }}
                  >
                    Email Address
                  </Text>
                  <Text 
                    className="text-gray-900 font-semibold"
                    style={{ fontSize: fontSize.base }}
                  >
                    {personalInfo.email}
                  </Text>
                </View>
                <FontAwesome name="chevron-right" size={14} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Phone */}
              <TouchableOpacity
                className="flex-row items-center justify-between p-4 border-b border-gray-100"
                onPress={() => handleEditField("phone", personalInfo.phone)}
              >
                <View className="flex-1">
                  <Text 
                    className="text-gray-500 mb-1"
                    style={{ fontSize: fontSize.sm }}
                  >
                    Phone Number
                  </Text>
                  <Text 
                    className="text-gray-900 font-semibold"
                    style={{ fontSize: fontSize.base }}
                  >
                    {personalInfo.phone}
                  </Text>
                </View>
                <FontAwesome name="chevron-right" size={14} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Address */}
              <TouchableOpacity
                className="flex-row items-center justify-between p-4 border-b border-gray-100"
                onPress={() => handleEditField("address", personalInfo.address)}
              >
                <View className="flex-1">
                  <Text 
                    className="text-gray-500 mb-1"
                    style={{ fontSize: fontSize.sm }}
                  >
                    Address
                  </Text>
                  <Text 
                    className="text-gray-900 font-semibold"
                    style={{ fontSize: fontSize.base }}
                  >
                    {personalInfo.address}
                  </Text>
                </View>
                <FontAwesome name="chevron-right" size={14} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Date of Birth */}
              <TouchableOpacity
                className="flex-row items-center justify-between p-4"
                onPress={() => handleEditField("dateOfBirth", personalInfo.dateOfBirth)}
              >
                <View className="flex-1">
                  <Text 
                    className="text-gray-500 mb-1"
                    style={{ fontSize: fontSize.sm }}
                  >
                    Date of Birth
                  </Text>
                  <Text 
                    className="text-gray-900 font-semibold"
                    style={{ fontSize: fontSize.base }}
                  >
                    {personalInfo.dateOfBirth}
                  </Text>
                </View>
                <FontAwesome name="chevron-right" size={14} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Notifications Section */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
            className="mx-6 mb-6"
          >
            <View className="flex-row items-center mb-4">
              <FontAwesome name="bell" size={20} color="#2563EB" />
              <Text 
                className="text-lg font-bold text-gray-900 ml-3"
                style={{ fontSize: fontSize.lg }}
              >
                Notifications
              </Text>
            </View>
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
              {/* Policy Reminders */}
              <View className="flex-row items-center justify-between p-4 border-b border-gray-100">
                <View className="flex-1 mr-4">
                  <Text 
                    className="text-gray-900 font-semibold mb-1"
                    style={{ fontSize: fontSize.base }}
                  >
                    Policy Reminders
                  </Text>
                  <Text 
                    className="text-gray-500"
                    style={{ fontSize: fontSize.sm }}
                  >
                    Get an alert when it's time to renew
                  </Text>
                </View>
                <Switch
                  value={policyReminders}
                  onValueChange={setPolicyReminders}
                  trackColor={{ false: "#E5E7EB", true: "#DBEAFE" }}
                  thumbColor={policyReminders ? "#2563EB" : "#9CA3AF"}
                />
              </View>

              {/* Email Documents */}
              <View className="flex-row items-center justify-between p-4">
                <View className="flex-1 mr-4">
                  <Text 
                    className="text-gray-900 font-semibold mb-1"
                    style={{ fontSize: fontSize.base }}
                  >
                    Email Documents
                  </Text>
                  <Text 
                    className="text-gray-500"
                    style={{ fontSize: fontSize.sm }}
                  >
                    Receive paperwork via email
                  </Text>
                </View>
                <Switch
                  value={emailDocuments}
                  onValueChange={setEmailDocuments}
                  trackColor={{ false: "#E5E7EB", true: "#DBEAFE" }}
                  thumbColor={emailDocuments ? "#2563EB" : "#9CA3AF"}
                />
              </View>
            </View>
          </Animated.View>

          {/* App Display Section */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            className="mx-6 mb-6"
          >
            <View className="flex-row items-center mb-4">
              <FontAwesome name="eye" size={20} color="#2563EB" />
              <Text 
                className="text-lg font-bold text-gray-900 ml-3"
                style={{ fontSize: fontSize.lg }}
              >
                App Display
              </Text>
            </View>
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
              {/* Text Size */}
              <View className="p-4 border-b border-gray-100">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-gray-900 font-semibold text-base">
                    Text Size
                  </Text>
                  <View className="bg-blue-50 px-3 py-1 rounded-full">
                    <Text className="text-blue-600 font-medium text-sm">
                      {getTextSizeLabel()}
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-gray-500 text-sm">A-</Text>
                  <View
                    ref={sliderRef}
                    className="flex-1 mx-4"
                    onLayout={(e) => {
                      const { width } = e.nativeEvent.layout;
                      setSliderWidth(width);
                    }}
                    {...panResponder.panHandlers}
                  >
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={(e) => {
                        updateSliderValue(e.nativeEvent.locationX);
                      }}
                    >
                      <View className="relative h-2 bg-gray-200 rounded-full">
                        <View
                          className="absolute h-2 bg-blue-600 rounded-full"
                          style={{ width: `${textSize * 100}%` }}
                        />
                        <View
                          className="absolute w-6 h-6 bg-blue-600 rounded-full items-center justify-center"
                          style={{
                            left: `${textSize * 100}%`,
                            marginLeft: -12,
                            top: -8,
                            shadowColor: "#2563EB",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.3,
                            shadowRadius: 4,
                            elevation: 4,
                          }}
                        >
                          <View className="w-3 h-3 bg-white rounded-full" />
                        </View>
                      </View>
                    </TouchableOpacity>
                  </View>
                  <Text className="text-gray-500 text-sm">A+</Text>
                </View>
              </View>

              {/* High Contrast Mode */}
              <View className="flex-row items-center justify-between p-4">
                <View className="flex-1 mr-4">
                  <Text className="text-gray-900 font-semibold text-base mb-1">
                    High Contrast Mode
                  </Text>
                  <Text className="text-gray-500 text-sm">
                    Make text easier to read
                  </Text>
                </View>
                <Switch
                  value={highContrastMode}
                  onValueChange={setHighContrastMode}
                  trackColor={{ false: "#E5E7EB", true: "#DBEAFE" }}
                  thumbColor={highContrastMode ? "#2563EB" : "#9CA3AF"}
                />
              </View>
            </View>
          </Animated.View>

          {/* Security Section */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600)}
            className="mx-6 mb-6"
          >
            <View className="flex-row items-center mb-4">
              <FontAwesome name="lock" size={20} color="#2563EB" />
              <Text className="text-lg font-bold text-gray-900 ml-3">
                Security
              </Text>
            </View>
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
              {/* Use Face ID */}
              <View className="flex-row items-center justify-between p-4">
                <View className="flex-1 mr-4">
                  <View className="flex-row items-center mb-1">
                    <Text className="text-gray-900 font-semibold text-base mr-2">
                      Use Face ID
                    </Text>
                    <View className="w-5 h-5 bg-gray-200 rounded-full items-center justify-center">
                      <View className="w-3 h-3 bg-gray-400 rounded-full" />
                    </View>
                  </View>
                  <Text className="text-gray-500 text-sm">
                    Log in without typing a password
                  </Text>
                </View>
                <Switch
                  value={useFaceID}
                  onValueChange={setUseFaceID}
                  trackColor={{ false: "#E5E7EB", true: "#DBEAFE" }}
                  thumbColor={useFaceID ? "#2563EB" : "#9CA3AF"}
                />
              </View>
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <Animated.View
            entering={FadeInUp.delay(600).duration(600)}
            className="mx-6 mb-6"
          >
            <View className="space-y-3">
              {/* Call Us Button */}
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
                <FontAwesome name="phone" size={18} color="white" />
                <Text className="text-white font-semibold text-base ml-2">
                  Need Help? Call Us
                </Text>
              </TouchableOpacity>

              {/* Log Out Button */}
              <TouchableOpacity
                className="bg-white border-2 border-blue-600 rounded-xl py-4 px-6 flex-row items-center justify-center"
                onPress={handleLogout}
                activeOpacity={0.8}
              >
                <Text className="text-blue-600 font-semibold text-base">
                  Log Out
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* App Version */}
          <Animated.View
            entering={FadeInUp.delay(700).duration(600)}
            className="items-center mb-6"
          >
            <Text className="text-gray-400 text-sm">App Version 4.2.0</Text>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Edit Modal */}
      <Modal
        visible={isEditModalOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsEditModalOpen(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl" style={{ maxHeight: "90%" }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 30 }}
            >
              {/* Modal Header */}
              <View className="flex-row items-center justify-between p-6 border-b border-gray-100">
                <Text className="text-xl font-bold text-gray-900">
                  Edit Personal Information
                </Text>
                <TouchableOpacity onPress={() => setIsEditModalOpen(false)}>
                  <FontAwesome name="times" size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>

              {/* Edit Form */}
              <View className="p-6 space-y-4">
                {/* Name */}
                <View>
                  <Text className="text-gray-600 text-sm mb-2 font-medium">
                    Full Name
                  </Text>
                  <TextInput
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                    value={editForm.name}
                    onChangeText={(text) =>
                      setEditForm((prev) => ({ ...prev, name: text }))
                    }
                    placeholder="Enter your full name"
                  />
                </View>

                {/* Email */}
                <View>
                  <Text className="text-gray-600 text-sm mb-2 font-medium">
                    Email Address
                  </Text>
                  <TextInput
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                    value={editForm.email}
                    onChangeText={(text) =>
                      setEditForm((prev) => ({ ...prev, email: text }))
                    }
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                {/* Phone */}
                <View>
                  <Text className="text-gray-600 text-sm mb-2 font-medium">
                    Phone Number
                  </Text>
                  <TextInput
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                    value={editForm.phone}
                    onChangeText={(text) =>
                      setEditForm((prev) => ({ ...prev, phone: text }))
                    }
                    placeholder="Enter your phone number"
                    keyboardType="phone-pad"
                  />
                </View>

                {/* Address */}
                <View>
                  <Text className="text-gray-600 text-sm mb-2 font-medium">
                    Address
                  </Text>
                  <TextInput
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                    value={editForm.address}
                    onChangeText={(text) =>
                      setEditForm((prev) => ({ ...prev, address: text }))
                    }
                    placeholder="Enter your address"
                    multiline
                    numberOfLines={2}
                  />
                </View>

                {/* Date of Birth */}
                <View>
                  <Text className="text-gray-600 text-sm mb-2 font-medium">
                    Date of Birth
                  </Text>
                  <TextInput
                    className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                    value={editForm.dateOfBirth}
                    onChangeText={(text) =>
                      setEditForm((prev) => ({ ...prev, dateOfBirth: text }))
                    }
                    placeholder="DD MMM YYYY (e.g., 12 May 1985)"
                  />
                </View>

                {/* Policy Number (Read-only) */}
                <View>
                  <Text className="text-gray-600 text-sm mb-2 font-medium">
                    Policy Number
                  </Text>
                  <View className="bg-gray-100 border border-gray-200 rounded-xl px-4 py-3">
                    <Text className="text-gray-600">{editForm.policyNumber}</Text>
                  </View>
                  <Text className="text-gray-400 text-xs mt-1">
                    Policy number cannot be changed
                  </Text>
                </View>

                {/* Save Button */}
                <TouchableOpacity
                  className="bg-blue-600 rounded-xl py-4 px-6 items-center mt-4"
                  onPress={handleSaveEdit}
                  activeOpacity={0.8}
                  style={{
                    shadowColor: "#2563EB",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 6,
                  }}
                >
                  <Text className="text-white font-semibold text-base">
                    Save Changes
                  </Text>
                </TouchableOpacity>

                {/* Cancel Button */}
                <TouchableOpacity
                  className="bg-white border-2 border-gray-200 rounded-xl py-4 px-6 items-center mt-2"
                  onPress={() => setIsEditModalOpen(false)}
                  activeOpacity={0.8}
                >
                  <Text className="text-gray-700 font-semibold text-base">
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfileScreen;
